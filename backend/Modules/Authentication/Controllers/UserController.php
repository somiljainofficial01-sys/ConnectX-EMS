<?php

namespace Modules\Authentication\Controllers;

use Core\Database;
use Modules\Authentication\Middleware\AuthMiddleware;
use Modules\Authentication\Models\User;
use Modules\Authentication\Support\Request;

class UserController
{
    /**
     * List all system user login accounts with linked employee data.
     */
    public function index(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        try {
            $db = Database::connection();
            $sql = 'SELECT u.user_id, u.employee_id, u.username, u.email, u.name, u.designation, u.role, u.status, u.last_login_at, u.created_at,
                           e.employee_code, e.full_name AS employee_name, d.department_name
                    FROM users u
                    LEFT JOIN employees e ON e.employee_id = u.employee_id
                    LEFT JOIN departments d ON d.department_id = e.department_id
                    ORDER BY u.created_at DESC';
            $stmt = $db->query($sql);
            $users = $stmt->fetchAll();

            // Map id field for frontend convenience
            $users = array_map(function ($row) {
                $row['id'] = $row['user_id'];
                return $row;
            }, $users);

            return ['success' => true, 'data' => $users];
        } catch (\Throwable $e) {
            error_log('[UserController::index] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Unable to load user accounts.', 'data' => [], 'status' => 500];
        }
    }

    /**
     * List employees who do not have an active login account yet.
     */
    public function unlinkedEmployees(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        try {
            $db = Database::connection();
            $sql = 'SELECT e.employee_id, e.employee_code, e.full_name, e.email, e.phone,
                           d.department_name, g.designation_name
                    FROM employees e
                    LEFT JOIN departments d ON d.department_id = e.department_id
                    LEFT JOIN designations g ON g.designation_id = e.designation_id
                    WHERE e.employee_id NOT IN (
                        SELECT employee_id FROM users WHERE employee_id IS NOT NULL AND employee_id != ""
                    )
                    ORDER BY e.full_name ASC';
            $stmt = $db->query($sql);
            $employees = $stmt->fetchAll();

            return ['success' => true, 'data' => $employees];
        } catch (\Throwable $e) {
            error_log('[UserController::unlinkedEmployees] Error: ' . $e->getMessage());
            return ['success' => true, 'data' => []];
        }
    }

    /**
     * Create a new user login account linked to an employee.
     */
    public function store(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        if (($auth['user']['role'] ?? '') !== 'ADMIN') {
            return ['success' => false, 'message' => 'Access denied. Administrator privileges required.', 'status' => 403];
        }

        $email = trim(strtolower((string) Request::input('email', '')));
        $username = trim((string) Request::input('username', ''));
        $password = (string) Request::input('password', '');
        $role = strtoupper(trim((string) Request::input('role', 'SALES_EXECUTIVE')));
        $status = trim((string) Request::input('status', 'Active'));
        $employeeId = trim((string) Request::input('employee_id', '')) ?: null;
        $name = trim((string) Request::input('name', ''));
        $designation = trim((string) Request::input('designation', ''));

        if ($email === '' || $password === '') {
            return ['success' => false, 'message' => 'Email and password are required.', 'status' => 422];
        }

        if ($username === '') {
            $username = explode('@', $email)[0];
        }

        $validRoles = ['ADMIN', 'HR', 'ASM', 'SALES_EXECUTIVE'];
        if (!in_array($role, $validRoles, true)) {
            $role = 'SALES_EXECUTIVE';
        }

        try {
            $db = Database::connection();

            // Check if email already exists
            $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE email = ?');
            $stmt->execute([$email]);
            if ((int) $stmt->fetchColumn() > 0) {
                return ['success' => false, 'message' => 'A user with this email already exists.', 'status' => 422];
            }

            // Check if username already exists
            $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE username = ?');
            $stmt->execute([$username]);
            if ((int) $stmt->fetchColumn() > 0) {
                $username .= rand(10, 99);
            }

            // If employee_id is provided, verify and populate name/designation if missing
            if ($employeeId) {
                $empStmt = $db->prepare('SELECT full_name, email, d.department_name, g.designation_name 
                                         FROM employees e 
                                         LEFT JOIN departments d ON d.department_id=e.department_id
                                         LEFT JOIN designations g ON g.designation_id=e.designation_id
                                         WHERE e.employee_id = ?');
                $empStmt->execute([$employeeId]);
                $emp = $empStmt->fetch();
                if ($emp) {
                    if (!$name) $name = $emp['full_name'];
                    if (!$designation) $designation = $emp['designation_name'] ?? '';
                }
            }

            $userId = self::uuid();
            $hash = password_hash($password, PASSWORD_BCRYPT);

            $insertStmt = $db->prepare(
                'INSERT INTO users (user_id, employee_id, username, email, password_hash, name, designation, role, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $insertStmt->execute([
                $userId,
                $employeeId,
                $username,
                $email,
                $hash,
                $name ?: $username,
                $designation ?: $role,
                $role,
                $status,
            ]);

            return [
                'success' => true,
                'message' => 'User login account created successfully.',
                'data' => [
                    'id' => $userId,
                    'user_id' => $userId,
                    'employee_id' => $employeeId,
                    'username' => $username,
                    'email' => $email,
                    'name' => $name,
                    'designation' => $designation,
                    'role' => $role,
                    'status' => $status,
                ],
            ];
        } catch (\Throwable $e) {
            error_log('[UserController::store] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Failed to create user account: ' . $e->getMessage(), 'status' => 500];
        }
    }

    /**
     * Update an existing user login account.
     */
    public function update(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        if (($auth['user']['role'] ?? '') !== 'ADMIN') {
            return ['success' => false, 'message' => 'Access denied. Administrator privileges required.', 'status' => 403];
        }

        $id = $params['id'] ?? (string) Request::input('id', '');
        if (!$id) {
            return ['success' => false, 'message' => 'User ID is required.', 'status' => 422];
        }

        $role = strtoupper(trim((string) Request::input('role', '')));
        $status = trim((string) Request::input('status', ''));
        $name = trim((string) Request::input('name', ''));
        $designation = trim((string) Request::input('designation', ''));
        $employeeId = Request::input('employee_id');

        try {
            $db = Database::connection();
            $updates = [];
            $bindings = [];

            if ($role) {
                $updates[] = 'role = ?';
                $bindings[] = $role;
            }
            if ($status) {
                $updates[] = 'status = ?';
                $bindings[] = $status;
            }
            if ($name) {
                $updates[] = 'name = ?';
                $bindings[] = $name;
            }
            if ($designation) {
                $updates[] = 'designation = ?';
                $bindings[] = $designation;
            }
            if ($employeeId !== null) {
                $updates[] = 'employee_id = ?';
                $bindings[] = $employeeId ?: null;
            }

            if (empty($updates)) {
                return ['success' => true, 'message' => 'No changes submitted.'];
            }

            $bindings[] = $id;
            $sql = 'UPDATE users SET ' . implode(', ', $updates) . ' WHERE user_id = ?';
            $stmt = $db->prepare($sql);
            $stmt->execute($bindings);

            return ['success' => true, 'message' => 'User account updated successfully.'];
        } catch (\Throwable $e) {
            error_log('[UserController::update] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Failed to update user: ' . $e->getMessage(), 'status' => 500];
        }
    }

    /**
     * Admin reset password for any user account.
     */
    public function resetPassword(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        if (($auth['user']['role'] ?? '') !== 'ADMIN') {
            return ['success' => false, 'message' => 'Access denied. Administrator privileges required.', 'status' => 403];
        }

        $id = $params['id'] ?? (string) Request::input('id', '');
        $newPassword = (string) Request::input('password', '');

        if (!$id || !$newPassword) {
            return ['success' => false, 'message' => 'User ID and new password are required.', 'status' => 422];
        }

        if (strlen($newPassword) < 6) {
            return ['success' => false, 'message' => 'Password must be at least 6 characters long.', 'status' => 422];
        }

        try {
            $db = Database::connection();
            $hash = password_hash($newPassword, PASSWORD_BCRYPT);
            $stmt = $db->prepare('UPDATE users SET password_hash = ? WHERE user_id = ?');
            $stmt->execute([$hash, $id]);

            return ['success' => true, 'message' => 'Password updated successfully. Employee can now log in with the new password.'];
        } catch (\Throwable $e) {
            error_log('[UserController::resetPassword] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Failed to reset password: ' . $e->getMessage(), 'status' => 500];
        }
    }

    /**
     * Toggle active/inactive or delete user.
     */
    public function destroy(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        if (($auth['user']['role'] ?? '') !== 'ADMIN') {
            return ['success' => false, 'message' => 'Access denied. Administrator privileges required.', 'status' => 403];
        }

        $id = $params['id'] ?? (string) Request::input('id', '');
        if (!$id) {
            return ['success' => false, 'message' => 'User ID is required.', 'status' => 422];
        }

        try {
            $db = Database::connection();
            $stmt = $db->prepare('UPDATE users SET status = "Inactive" WHERE user_id = ?');
            $stmt->execute([$id]);

            return ['success' => true, 'message' => 'User account deactivated.'];
        } catch (\Throwable $e) {
            error_log('[UserController::destroy] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Failed to deactivate user.', 'status' => 500];
        }
    }

    /**
     * Get user login record for a specific employee.
     */
    public function getByEmployee(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        $id = $params['id'] ?? (string) Request::input('id', '');
        if (!$id) {
            return ['success' => false, 'message' => 'Employee ID is required.', 'status' => 422];
        }

        try {
            $db = Database::connection();
            $stmt = $db->prepare('SELECT user_id, employee_id, username, email, name, designation, role, status, last_login_at 
                                  FROM users 
                                  WHERE employee_id = ? OR email = ? 
                                  LIMIT 1');
            $stmt->execute([$id, $id]);
            $user = $stmt->fetch();

            if ($user) {
                $user['id'] = $user['user_id'];
                return ['success' => true, 'hasAccount' => true, 'data' => $user];
            }

            return ['success' => true, 'hasAccount' => false, 'data' => null];
        } catch (\Throwable $e) {
            error_log('[UserController::getByEmployee] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Failed to check employee user account.', 'status' => 500];
        }
    }

    /**
     * Synchronize employee login account on Add / Edit employee.
     */
    public function syncEmployeeUser(array $params): array
    {
        $auth = AuthMiddleware::handle();
        if (isset($auth['error'])) {
            return ['success' => false, 'message' => $auth['error'], 'status' => $auth['status']];
        }

        if (($auth['user']['role'] ?? '') !== 'ADMIN' && ($auth['user']['role'] ?? '') !== 'HR') {
            return ['success' => false, 'message' => 'Access denied. Administrator or HR privileges required.', 'status' => 403];
        }

        $employeeId = trim((string) Request::input('employee_id', '')) ?: null;
        $name = trim((string) Request::input('name', ''));
        $email = trim(strtolower((string) Request::input('email', '')));
        $designation = trim((string) Request::input('designation', ''));
        $role = strtoupper(trim((string) Request::input('role', 'SALES_EXECUTIVE')));
        $username = trim((string) Request::input('username', ''));
        $password = (string) Request::input('password', '');
        $status = trim((string) Request::input('status', 'Active'));
        $enableLogin = Request::input('enable_login', true);

        if ($email === '') {
            return ['success' => false, 'message' => 'Employee email is required to configure portal login.', 'status' => 422];
        }

        $validRoles = ['ADMIN', 'HR', 'ASM', 'SALES_EXECUTIVE'];
        if (!in_array($role, $validRoles, true)) {
            $role = 'SALES_EXECUTIVE';
        }

        try {
            $db = Database::connection();

            // Check if user already exists by employee_id or email
            $existing = null;
            if ($employeeId) {
                $checkStmt = $db->prepare('SELECT * FROM users WHERE employee_id = ? LIMIT 1');
                $checkStmt->execute([$employeeId]);
                $existing = $checkStmt->fetch();
            }

            if (!$existing) {
                $checkStmt = $db->prepare('SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1');
                $checkStmt->execute([$email]);
                $existing = $checkStmt->fetch();
            }

            // If login disabled and user exists, deactivate
            if (!$enableLogin) {
                if ($existing) {
                    $upd = $db->prepare('UPDATE users SET status = "Inactive" WHERE user_id = ?');
                    $upd->execute([$existing['user_id']]);
                }
                return ['success' => true, 'message' => 'Portal login disabled for this employee.'];
            }

            // If user already exists, update info & role & optionally password
            if ($existing) {
                $userId = $existing['user_id'];
                $updates = ['name = ?', 'designation = ?', 'role = ?', 'status = ?', 'employee_id = ?'];
                $bindings = [$name ?: $existing['name'], $designation ?: $existing['designation'], $role, $status, $employeeId ?: $existing['employee_id']];

                if ($username !== '' && $username !== $existing['username']) {
                    // Check if new username is unique
                    $uCheck = $db->prepare('SELECT COUNT(*) FROM users WHERE username = ? AND user_id != ?');
                    $uCheck->execute([$username, $userId]);
                    if ((int)$uCheck->fetchColumn() === 0) {
                        $updates[] = 'username = ?';
                        $bindings[] = $username;
                    }
                }

                if ($password !== '') {
                    $updates[] = 'password_hash = ?';
                    $bindings[] = password_hash($password, PASSWORD_BCRYPT);
                }

                $bindings[] = $userId;
                $sql = 'UPDATE users SET ' . implode(', ', $updates) . ' WHERE user_id = ?';
                $stmt = $db->prepare($sql);
                $stmt->execute($bindings);

                return [
                    'success' => true,
                    'message' => 'Employee login credentials updated successfully.',
                    'data' => [
                        'user_id' => $userId,
                        'username' => $username ?: $existing['username'],
                        'email' => $email,
                        'role' => $role,
                        'status' => $status
                    ]
                ];
            }

            // Create new user account for employee
            if ($username === '') {
                $username = explode('@', $email)[0];
            }

            // Ensure username uniqueness
            $uCheck = $db->prepare('SELECT COUNT(*) FROM users WHERE username = ?');
            $uCheck->execute([$username]);
            if ((int)$uCheck->fetchColumn() > 0) {
                $username .= rand(10, 99);
            }

            $initialPassword = $password !== '' ? $password : 'ConnectX@123';
            $hash = password_hash($initialPassword, PASSWORD_BCRYPT);
            $userId = self::uuid();

            $insertStmt = $db->prepare(
                'INSERT INTO users (user_id, employee_id, username, email, password_hash, name, designation, role, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $insertStmt->execute([
                $userId,
                $employeeId,
                $username,
                $email,
                $hash,
                $name ?: $username,
                $designation ?: $role,
                $role,
                $status,
            ]);

            return [
                'success' => true,
                'message' => 'Employee portal login account created successfully.',
                'data' => [
                    'user_id' => $userId,
                    'username' => $username,
                    'email' => $email,
                    'role' => $role,
                    'status' => $status,
                    'initialPassword' => $initialPassword,
                ]
            ];
        } catch (\Throwable $e) {
            error_log('[UserController::syncEmployeeUser] Error: ' . $e->getMessage());
            return ['success' => false, 'message' => 'Failed to synchronize employee user: ' . $e->getMessage(), 'status' => 500];
        }
    }

    private static function uuid(): string
    {
        $bytes = random_bytes(16);
        $bytes[6] = chr((ord($bytes[6]) & 0x0f) | 0x40);
        $bytes[8] = chr((ord($bytes[8]) & 0x3f) | 0x80);
        $hex = bin2hex($bytes);
        return sprintf('%s-%s-%s-%s-%s', substr($hex, 0, 8), substr($hex, 8, 4), substr($hex, 12, 4), substr($hex, 16, 4), substr($hex, 20));
    }
}
