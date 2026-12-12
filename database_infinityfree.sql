-- ============================================================
-- ConnectX EMS Complete Database Schema & Seed Data
-- Compatible with InfinityFree MySQL / MariaDB (phpMyAdmin)
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";

-- ------------------------------------------------------------
-- 1. DEPARTMENTS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS departments (
    department_id CHAR(36) PRIMARY KEY,
    department_name VARCHAR(150) NOT NULL UNIQUE,
    head VARCHAR(150) NULL,
    description TEXT NULL,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO departments (department_id, department_name, head) VALUES
('00000000-0000-4000-8000-000000000001', 'Administration', 'System Admin'),
('00000000-0000-4000-8000-000000000002', 'Human Resources', 'Sakshi Bansal'),
('00000000-0000-4000-8000-000000000003', 'Sales', 'Gaurav Kumar'),
('00000000-0000-4000-8000-000000000004', 'Operations', 'Rajesh Mehta');

-- ------------------------------------------------------------
-- 2. DESIGNATIONS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS designations (
    designation_id CHAR(36) PRIMARY KEY,
    designation_name VARCHAR(150) NOT NULL UNIQUE,
    description TEXT NULL,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO designations (designation_id, designation_name) VALUES
('00000000-0000-4000-8000-000000000011', 'Administrator'),
('00000000-0000-4000-8000-000000000012', 'HR Manager'),
('00000000-0000-4000-8000-000000000013', 'Area Sales Manager'),
('00000000-0000-4000-8000-000000000014', 'Sales Executive');

-- ------------------------------------------------------------
-- 3. EMPLOYMENT TYPES
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS employment_types (
    employment_type_id CHAR(36) PRIMARY KEY,
    employment_type_name VARCHAR(100) NOT NULL UNIQUE,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO employment_types (employment_type_id, employment_type_name) VALUES
('00000000-0000-4000-8000-000000000021', 'Full Time'),
('00000000-0000-4000-8000-000000000022', 'Part Time'),
('00000000-0000-4000-8000-000000000023', 'Contract');

-- ------------------------------------------------------------
-- 4. WORK LOCATIONS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS work_locations (
    work_location_id CHAR(36) PRIMARY KEY,
    location_name VARCHAR(150) NOT NULL UNIQUE,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO work_locations (work_location_id, location_name) VALUES
('00000000-0000-4000-8000-000000000031', 'Head Office'),
('00000000-0000-4000-8000-000000000032', 'Delhi'),
('00000000-0000-4000-8000-000000000033', 'Remote');

-- ------------------------------------------------------------
-- 5. EMPLOYEE STATUSES
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS employee_statuses (
    employee_status_id CHAR(36) PRIMARY KEY,
    status_name VARCHAR(100) NOT NULL UNIQUE,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO employee_statuses (employee_status_id, status_name) VALUES
('00000000-0000-4000-8000-000000000041', 'Active'),
('00000000-0000-4000-8000-000000000042', 'Inactive');

-- ------------------------------------------------------------
-- 6. EMPLOYEES
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS employees (
    employee_id CHAR(36) PRIMARY KEY,
    employee_code VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    gender ENUM('Male','Female','Other') NOT NULL,
    date_of_birth DATE NULL,
    blood_group VARCHAR(5) NULL,
    emergency_contact_name VARCHAR(150) NULL,
    emergency_contact_relationship VARCHAR(50) NULL,
    emergency_contact_phone VARCHAR(20) NULL,
    department_id CHAR(36) NOT NULL,
    designation_id CHAR(36) NOT NULL,
    reporting_manager_id CHAR(36) NULL,
    date_of_joining DATE NOT NULL,
    employment_type_id CHAR(36) NOT NULL,
    work_location_id CHAR(36) NOT NULL,
    employee_status_id CHAR(36) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_employee_department FOREIGN KEY (department_id) REFERENCES departments(department_id),
    CONSTRAINT fk_employee_designation FOREIGN KEY (designation_id) REFERENCES designations(designation_id),
    CONSTRAINT fk_employee_manager FOREIGN KEY (reporting_manager_id) REFERENCES employees(employee_id) ON DELETE SET NULL,
    CONSTRAINT fk_employee_type FOREIGN KEY (employment_type_id) REFERENCES employment_types(employment_type_id),
    CONSTRAINT fk_employee_location FOREIGN KEY (work_location_id) REFERENCES work_locations(work_location_id),
    CONSTRAINT fk_employee_status FOREIGN KEY (employee_status_id) REFERENCES employee_statuses(employee_status_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO employees (
    employee_id, employee_code, full_name, email, phone, gender,
    department_id, designation_id, reporting_manager_id, date_of_joining,
    employment_type_id, work_location_id, employee_status_id
) VALUES
('e1000000-0000-4000-8000-000000000001', 'EMP001', 'Harshit Goel', 'admin@connectx.com', '9876543210', 'Male', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000011', NULL, '2023-01-01', '00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-000000000031', '00000000-0000-4000-8000-000000000041'),
('e1000000-0000-4000-8000-000000000002', 'EMP002', 'Sakshi Bansal', 'sakshi@connectx.com', '9876543211', 'Female', '00000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000012', NULL, '2023-02-01', '00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-000000000031', '00000000-0000-4000-8000-000000000041'),
('e1000000-0000-4000-8000-000000000003', 'EMP003', 'Gaurav Kumar', 'gaurav@connectx.com', '9876543212', 'Male', '00000000-0000-4000-8000-000000000003', '00000000-0000-4000-8000-000000000013', NULL, '2023-03-01', '00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-000000000032', '00000000-0000-4000-8000-000000000041'),
('e1000000-0000-4000-8000-000000000004', 'EMP004', 'Nisha Barnwal', 'nisha.se@connectx.com', '9876543213', 'Female', '00000000-0000-4000-8000-000000000003', '00000000-0000-4000-8000-000000000014', 'e1000000-0000-4000-8000-000000000003', '2023-04-01', '00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-000000000032', '00000000-0000-4000-8000-000000000041'),
('e1000000-0000-4000-8000-000000000005', 'EMP005', 'Niyati Kansal', 'niyati.se@connectx.com', '9876543214', 'Female', '00000000-0000-4000-8000-000000000003', '00000000-0000-4000-8000-000000000014', 'e1000000-0000-4000-8000-000000000003', '2023-05-01', '00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-000000000032', '00000000-0000-4000-8000-000000000041');

-- ------------------------------------------------------------
-- 7. USERS (Authentication & Role Management)
-- Default password for all demo users is: ConnectX@123
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    user_id CHAR(36) PRIMARY KEY,
    employee_id CHAR(36) NULL UNIQUE,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(150) NULL,
    designation VARCHAR(100) NULL,
    avatar VARCHAR(500) NULL,
    role ENUM('ADMIN', 'HR', 'ASM', 'SALES_EXECUTIVE') NOT NULL DEFAULT 'SALES_EXECUTIVE',
    status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
    last_login_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO users (user_id, employee_id, username, email, password_hash, name, designation, role, status) VALUES
('u1000000-0000-4000-8000-000000000001', 'e1000000-0000-4000-8000-000000000001', 'admin', 'admin@connectx.com', '$2y$10$oLQRm7Zn46aG6h1D6i58U.vCKzsZYBNN9DLsEExvQzLiqng02aAG6', 'Harshit Goel', 'Administrator', 'ADMIN', 'Active'),
('u1000000-0000-4000-8000-000000000002', 'e1000000-0000-4000-8000-000000000002', 'sakshi.hr', 'sakshi@connectx.com', '$2y$10$oLQRm7Zn46aG6h1D6i58U.vCKzsZYBNN9DLsEExvQzLiqng02aAG6', 'Sakshi Bansal', 'HR Manager', 'HR', 'Active'),
('u1000000-0000-4000-8000-000000000003', 'e1000000-0000-4000-8000-000000000003', 'gaurav.asm', 'gaurav@connectx.com', '$2y$10$oLQRm7Zn46aG6h1D6i58U.vCKzsZYBNN9DLsEExvQzLiqng02aAG6', 'Gaurav Kumar', 'Area Sales Manager', 'ASM', 'Active'),
('u1000000-0000-4000-8000-000000000004', 'e1000000-0000-4000-8000-000000000004', 'nisha.se', 'nisha.se@connectx.com', '$2y$10$oLQRm7Zn46aG6h1D6i58U.vCKzsZYBNN9DLsEExvQzLiqng02aAG6', 'Nisha Barnwal', 'Sales Executive', 'SALES_EXECUTIVE', 'Active'),
('u1000000-0000-4000-8000-000000000005', 'e1000000-0000-4000-8000-000000000005', 'niyati.se', 'niyati.se@connectx.com', '$2y$10$oLQRm7Zn46aG6h1D6i58U.vCKzsZYBNN9DLsEExvQzLiqng02aAG6', 'Niyati Kansal', 'Sales Executive', 'SALES_EXECUTIVE', 'Active');

-- ------------------------------------------------------------
-- 8. ROLES & PERMISSIONS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS roles (
    role_id CHAR(36) PRIMARY KEY,
    role_code VARCHAR(50) NOT NULL UNIQUE,
    role_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NULL,
    status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO roles (role_id, role_code, role_name, description) VALUES
('r1000000-0000-4000-8000-000000000001', 'ADMIN', 'Administrator', 'Full system access'),
('r1000000-0000-4000-8000-000000000002', 'HR', 'HR Manager', 'Employee, attendance, leave and payroll access'),
('r1000000-0000-4000-8000-000000000003', 'ASM', 'Area Sales Manager', 'Sales, targets, territories and team approvals'),
('r1000000-0000-4000-8000-000000000004', 'SALES_EXECUTIVE', 'Sales Executive', 'Sales leads, visits and orders access');

CREATE TABLE IF NOT EXISTS permissions (
    permission_id CHAR(36) PRIMARY KEY,
    permission_code VARCHAR(100) NOT NULL UNIQUE,
    permission_name VARCHAR(150) NOT NULL,
    description TEXT NULL,
    module VARCHAR(100) NOT NULL,
    status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id CHAR(36) NOT NULL,
    permission_id CHAR(36) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (role_id, permission_id),
    CONSTRAINT fk_role_permissions_role FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_role_permissions_permission FOREIGN KEY (permission_id) REFERENCES permissions(permission_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_roles (
    user_role_id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    role_id CHAR(36) NOT NULL,
    assigned_by CHAR(36) NULL,
    assigned_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Active', 'Revoked') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_user_role UNIQUE (user_id, role_id),
    CONSTRAINT fk_user_role_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_user_role_role FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO user_roles (user_role_id, user_id, role_id) VALUES
('ur000000-0000-4000-8000-000000000001', 'u1000000-0000-4000-8000-000000000001', 'r1000000-0000-4000-8000-000000000001'),
('ur000000-0000-4000-8000-000000000002', 'u1000000-0000-4000-8000-000000000002', 'r1000000-0000-4000-8000-000000000002'),
('ur000000-0000-4000-8000-000000000003', 'u1000000-0000-4000-8000-000000000003', 'r1000000-0000-4000-8000-000000000003'),
('ur000000-0000-4000-8000-000000000004', 'u1000000-0000-4000-8000-000000000004', 'r1000000-0000-4000-8000-000000000004'),
('ur000000-0000-4000-8000-000000000005', 'u1000000-0000-4000-8000-000000000005', 'r1000000-0000-4000-8000-000000000004');

-- ------------------------------------------------------------
-- 9. PASSWORD RESETS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS password_resets (
    password_reset_id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    expires_at DATETIME NOT NULL,
    used_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_password_reset_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 10. ATTENDANCE
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    employee_id VARCHAR(50) NOT NULL,
    attendance_date DATE NOT NULL,
    check_in TIME NULL,
    check_out TIME NULL,
    break_minutes INT UNSIGNED NOT NULL DEFAULT 0,
    working_hours DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    overtime DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    break_started_at DATETIME NULL,
    status ENUM('Present','Absent','Late','Half Day','Work From Home','Leave','Holiday','Weekend') NOT NULL DEFAULT 'Present',
    shift VARCHAR(100) NULL,
    remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_attendance_employee_date (employee_id, attendance_date),
    KEY idx_attendance_employee (employee_id),
    KEY idx_attendance_date (attendance_date),
    KEY idx_attendance_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 11. LEAVE MANAGEMENT
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS leave_policies (
    leave_policy_id CHAR(36) PRIMARY KEY,
    leave_policy_code VARCHAR(20) NOT NULL UNIQUE,
    leave_policy_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NULL,
    annual_quota DECIMAL(5,2) NOT NULL,
    accrual_frequency ENUM('Monthly','Quarterly','Yearly') NOT NULL,
    accrual_method ENUM('Pro-rata','Upfront') NOT NULL,
    allow_half_day BOOLEAN NOT NULL DEFAULT FALSE,
    requires_document BOOLEAN NOT NULL DEFAULT FALSE,
    is_paid BOOLEAN NOT NULL DEFAULT TRUE,
    carry_forward_allowed BOOLEAN NOT NULL DEFAULT FALSE,
    max_carry_forward_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO leave_policies (
    leave_policy_id, leave_policy_code, leave_policy_name, description, annual_quota,
    accrual_frequency, accrual_method, allow_half_day, requires_document, is_paid, carry_forward_allowed, max_carry_forward_days
) VALUES
('lp000000-0000-4000-8000-000000000001', 'CL', 'Casual Leave', 'General purpose personal leave', 12.00, 'Monthly', 'Pro-rata', TRUE, FALSE, TRUE, FALSE, 0),
('lp000000-0000-4000-8000-000000000002', 'SL', 'Sick Leave', 'Medical and illness leave', 10.00, 'Yearly', 'Upfront', TRUE, TRUE, TRUE, FALSE, 0),
('lp000000-0000-4000-8000-000000000003', 'EL', 'Earned Leave', 'Annual vacation leave', 15.00, 'Yearly', 'Upfront', FALSE, FALSE, TRUE, TRUE, 5);

CREATE TABLE IF NOT EXISTS employee_leave_balances (
    leave_balance_id CHAR(36) PRIMARY KEY,
    employee_id CHAR(36) NOT NULL,
    leave_policy_id CHAR(36) NOT NULL,
    leave_year YEAR NOT NULL,
    allocated_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    used_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    remaining_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_employee_leave_balance UNIQUE (employee_id, leave_policy_id, leave_year),
    CONSTRAINT fk_leave_balance_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
    CONSTRAINT fk_leave_balance_policy FOREIGN KEY (leave_policy_id) REFERENCES leave_policies(leave_policy_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leave_requests (
    leave_request_id CHAR(36) PRIMARY KEY,
    employee_id CHAR(36) NOT NULL,
    leave_policy_id CHAR(36) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    day_type ENUM('Full Day','First Half','Second Half') NOT NULL DEFAULT 'Full Day',
    reason TEXT NOT NULL,
    emergency_contact VARCHAR(20) NULL,
    status ENUM('Pending','Under Review','Approved','Rejected','Cancelled') NOT NULL DEFAULT 'Pending',
    applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_leave_request_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
    CONSTRAINT fk_leave_request_policy FOREIGN KEY (leave_policy_id) REFERENCES leave_policies(leave_policy_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leave_approvals (
    approval_id CHAR(36) PRIMARY KEY,
    leave_request_id CHAR(36) NOT NULL,
    approver_employee_id CHAR(36) NOT NULL,
    approval_level ENUM('ASM','HR') NOT NULL,
    decision ENUM('Pending','Approved','Rejected') NOT NULL DEFAULT 'Pending',
    remarks TEXT NULL,
    action_date DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_leave_approval_request FOREIGN KEY (leave_request_id) REFERENCES leave_requests(leave_request_id) ON DELETE CASCADE,
    CONSTRAINT fk_leave_approval_employee FOREIGN KEY (approver_employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS company_holidays (
    holiday_id CHAR(36) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    holiday_date DATE NOT NULL,
    holiday_type ENUM('Public Holiday','Optional Holiday','Company Holiday') NOT NULL,
    location VARCHAR(100) NOT NULL DEFAULT 'All',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_company_holiday UNIQUE (holiday_date, title, location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO company_holidays (holiday_id, title, holiday_date, holiday_type, location) VALUES
('h1000000-0000-4000-8000-000000000001', 'New Year', '2026-01-01', 'Public Holiday', 'All'),
('h1000000-0000-4000-8000-000000000002', 'Republic Day', '2026-01-26', 'Public Holiday', 'All'),
('h1000000-0000-4000-8000-000000000003', 'Holi', '2026-03-04', 'Public Holiday', 'All'),
('h1000000-0000-4000-8000-000000000004', 'Independence Day', '2026-08-15', 'Public Holiday', 'All'),
('h1000000-0000-4000-8000-000000000005', 'Diwali', '2026-11-08', 'Public Holiday', 'All');

-- ------------------------------------------------------------
-- 12. PAYROLL MANAGEMENT
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS salary_structures (
    salary_structure_id CHAR(36) PRIMARY KEY,
    structure_name VARCHAR(100) NOT NULL,
    basic_salary DECIMAL(12,2) NOT NULL DEFAULT 0,
    hra DECIMAL(12,2) NOT NULL DEFAULT 0,
    da DECIMAL(12,2) NOT NULL DEFAULT 0,
    special_allowance DECIMAL(12,2) NOT NULL DEFAULT 0,
    provident_fund DECIMAL(12,2) NOT NULL DEFAULT 0,
    professional_tax DECIMAL(12,2) NOT NULL DEFAULT 0,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO salary_structures (salary_structure_id, structure_name, basic_salary, hra, special_allowance, provident_fund) VALUES
('ss000000-0000-4000-8000-000000000001', 'Executive Standard', 25000.00, 10000.00, 5000.00, 3000.00),
('ss000000-0000-4000-8000-000000000002', 'Manager Standard', 50000.00, 20000.00, 10000.00, 6000.00);

CREATE TABLE IF NOT EXISTS payroll_periods (
    payroll_period_id CHAR(36) PRIMARY KEY,
    payroll_month TINYINT NOT NULL,
    payroll_year YEAR NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    status ENUM('Draft','Processing','Verification','Completed','Locked') NOT NULL DEFAULT 'Draft',
    processed_by CHAR(36) NULL,
    processed_at DATETIME NULL,
    locked_by CHAR(36) NULL,
    locked_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_payroll_period UNIQUE (payroll_month, payroll_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payrolls (
    payroll_id CHAR(36) PRIMARY KEY,
    payroll_period_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    salary_structure_id CHAR(36) NOT NULL,
    attendance_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    payable_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    lop_days DECIMAL(5,2) NOT NULL DEFAULT 0,
    overtime_hours DECIMAL(5,2) NOT NULL DEFAULT 0,
    gross_salary DECIMAL(12,2) NOT NULL DEFAULT 0,
    total_incentives DECIMAL(12,2) NOT NULL DEFAULT 0,
    total_deductions DECIMAL(12,2) NOT NULL DEFAULT 0,
    net_salary DECIMAL(12,2) NOT NULL DEFAULT 0,
    verification_status ENUM('Pending','Verified','Rejected') NOT NULL DEFAULT 'Pending',
    verified_by CHAR(36) NULL,
    verified_at DATETIME NULL,
    payroll_status ENUM('Draft','Processing','Approved','Paid') NOT NULL DEFAULT 'Draft',
    processed_by CHAR(36) NULL,
    processed_at DATETIME NULL,
    approved_by CHAR(36) NULL,
    approved_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_payroll_employee_period UNIQUE (payroll_period_id, employee_id),
    CONSTRAINT fk_payroll_period FOREIGN KEY (payroll_period_id) REFERENCES payroll_periods(payroll_period_id) ON DELETE CASCADE,
    CONSTRAINT fk_payroll_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE,
    CONSTRAINT fk_payroll_salary_structure FOREIGN KEY (salary_structure_id) REFERENCES salary_structures(salary_structure_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payslips (
    payslip_id CHAR(36) PRIMARY KEY,
    payroll_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    payslip_number VARCHAR(50) NOT NULL UNIQUE,
    pdf_url VARCHAR(500) NOT NULL,
    generated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_payslip_payroll UNIQUE (payroll_id),
    CONSTRAINT fk_payslip_payroll FOREIGN KEY (payroll_id) REFERENCES payrolls(payroll_id) ON DELETE CASCADE,
    CONSTRAINT fk_payslip_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 13. SALES MODULE
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS territories (
    territory_id CHAR(36) PRIMARY KEY,
    territory_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NULL,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO territories (territory_id, territory_name, description) VALUES
('t1000000-0000-4000-8000-000000000001', 'North Region', 'Delhi, Punjab, Haryana'),
('t1000000-0000-4000-8000-000000000002', 'West Region', 'Maharashtra, Gujarat'),
('t1000000-0000-4000-8000-000000000003', 'South Region', 'Karnataka, Tamil Nadu');

CREATE TABLE IF NOT EXISTS territory_assignments (
    assignment_id CHAR(36) PRIMARY KEY,
    territory_id CHAR(36) NOT NULL,
    assigned_to_employee_id CHAR(36) NOT NULL,
    assigned_by_employee_id CHAR(36) NOT NULL,
    assigned_date DATE NOT NULL,
    effective_from DATE NOT NULL,
    effective_to DATE NULL,
    status ENUM('Active','Inactive','Completed') NOT NULL DEFAULT 'Active',
    remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_territory_assignment_territory FOREIGN KEY (territory_id) REFERENCES territories(territory_id) ON DELETE CASCADE,
    CONSTRAINT fk_territory_assignment_employee FOREIGN KEY (assigned_to_employee_id) REFERENCES employees(employee_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS target_types (
    target_type_id CHAR(36) PRIMARY KEY,
    target_type_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT NULL,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO target_types (target_type_id, target_type_name) VALUES
('tt000000-0000-4000-8000-000000000001', 'Revenue Target'),
('tt000000-0000-4000-8000-000000000002', 'Unit Sales Target');

CREATE TABLE IF NOT EXISTS targets (
    target_id CHAR(36) PRIMARY KEY,
    target_type_id CHAR(36) NOT NULL,
    assigned_to_employee_id CHAR(36) NOT NULL,
    territory_id CHAR(36) NULL,
    target_period ENUM('Monthly','Quarterly','Yearly') NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    target_value DECIMAL(12,2) NOT NULL,
    achieved_value DECIMAL(12,2) NOT NULL DEFAULT 0,
    status ENUM('Active','Inactive','Completed') NOT NULL DEFAULT 'Active',
    assigned_by_employee_id CHAR(36) NOT NULL,
    assigned_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_target_type FOREIGN KEY (target_type_id) REFERENCES target_types(target_type_id),
    CONSTRAINT fk_target_assigned_to FOREIGN KEY (assigned_to_employee_id) REFERENCES employees(employee_id),
    CONSTRAINT fk_target_territory FOREIGN KEY (territory_id) REFERENCES territories(territory_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
    lead_id CHAR(36) PRIMARY KEY,
    segment ENUM('B2B','B2C') NOT NULL,
    lead_name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NULL,
    contact_person VARCHAR(255) NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NULL,
    requirement TEXT NULL,
    estimated_value DECIMAL(12,2) NOT NULL DEFAULT 0,
    gst_number VARCHAR(30) NULL,
    assigned_employee_id CHAR(36) NOT NULL,
    lead_source ENUM('Reference','Website','Social Media','Walk-In','Cold Calling','Other') NULL,
    lead_priority ENUM('Low','Medium','High') NOT NULL DEFAULT 'Medium',
    current_status ENUM('New Lead','Contacted','Proposal Sent','In Negotiation','Closed','Archived') NOT NULL DEFAULT 'New Lead',
    region VARCHAR(100) NULL,
    next_follow_up_date DATE NULL,
    remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_lead_assigned_employee FOREIGN KEY (assigned_employee_id) REFERENCES employees(employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS clients (
    client_id CHAR(36) PRIMARY KEY,
    lead_id CHAR(36) NULL,
    client_name VARCHAR(150) NOT NULL,
    contact_person VARCHAR(150) NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NULL,
    address TEXT NULL,
    city VARCHAR(100) NULL,
    state VARCHAR(100) NULL,
    pincode VARCHAR(20) NULL,
    status ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    assigned_employee_id CHAR(36) NOT NULL,
    remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_client_lead FOREIGN KEY (lead_id) REFERENCES leads(lead_id) ON DELETE SET NULL,
    CONSTRAINT fk_client_assigned_employee FOREIGN KEY (assigned_employee_id) REFERENCES employees(employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
    order_id CHAR(36) PRIMARY KEY,
    order_no VARCHAR(50) NOT NULL UNIQUE,
    client_id CHAR(36) NOT NULL,
    employee_id CHAR(36) NOT NULL,
    lead_id CHAR(36) NULL,
    territory_id CHAR(36) NULL,
    order_type ENUM('B2B','B2C') NOT NULL DEFAULT 'B2B',
    item_count INT NOT NULL DEFAULT 0,
    order_value DECIMAL(12,2) NOT NULL,
    order_status ENUM('Pending','Confirmed','Packed','Dispatched','Delivered','Cancelled') NOT NULL DEFAULT 'Pending',
    payment_status ENUM('Paid','Pending') NOT NULL DEFAULT 'Pending',
    delivery_address TEXT NULL,
    order_date DATE NOT NULL,
    remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_order_client FOREIGN KEY (client_id) REFERENCES clients(client_id),
    CONSTRAINT fk_order_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
    CONSTRAINT fk_order_lead FOREIGN KEY (lead_id) REFERENCES leads(lead_id) ON DELETE SET NULL,
    CONSTRAINT fk_order_territory FOREIGN KEY (territory_id) REFERENCES territories(territory_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS client_visits (
    visit_id CHAR(36) PRIMARY KEY,
    employee_id CHAR(36) NOT NULL,
    client_id CHAR(36) NOT NULL,
    visit_date DATE NOT NULL,
    purpose VARCHAR(255) NOT NULL,
    discussion_summary TEXT NULL,
    outcome TEXT NULL,
    next_followup_date DATE NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_client_visit_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
    CONSTRAINT fk_client_visit_client FOREIGN KEY (client_id) REFERENCES clients(client_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS expenses (
    expense_id CHAR(36) PRIMARY KEY,
    employee_id CHAR(36) NOT NULL,
    expense_date DATE NOT NULL,
    expense_type ENUM('Travel','Meeting','Client Visit','Other') NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    description TEXT NULL,
    status ENUM('Pending','Approved','Rejected') NOT NULL DEFAULT 'Pending',
    reviewed_by_employee_id CHAR(36) NULL,
    reviewed_at DATETIME NULL,
    review_remarks TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_expense_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS daily_activity_reports (
    report_id CHAR(36) PRIMARY KEY,
    employee_id CHAR(36) NOT NULL,
    report_date DATE NOT NULL,
    total_client_visits INT NOT NULL DEFAULT 0,
    total_leads_generated INT NOT NULL DEFAULT 0,
    total_followups INT NOT NULL DEFAULT 0,
    activity_summary TEXT NOT NULL,
    challenges_faced TEXT NULL,
    plan_for_next_day TEXT NULL,
    review_status ENUM('Pending','Reviewed') NOT NULL DEFAULT 'Pending',
    reviewed_by_employee_id CHAR(36) NULL,
    reviewed_at DATETIME NULL,
    asm_feedback TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_daily_report_employee FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
    CONSTRAINT uk_employee_report_date UNIQUE (employee_id, report_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sales_activity_logs (
    activity_id CHAR(36) PRIMARY KEY,
    lead_id CHAR(36) NOT NULL,
    activity_type ENUM('Call','Meeting','Email','Note','System') NOT NULL DEFAULT 'Note',
    note TEXT NOT NULL,
    created_by CHAR(36) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_sales_activity_lead FOREIGN KEY (lead_id) REFERENCES leads(lead_id) ON DELETE CASCADE,
    CONSTRAINT fk_sales_activity_employee FOREIGN KEY (created_by) REFERENCES employees(employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lead_status_history (
    history_id CHAR(36) PRIMARY KEY,
    lead_id CHAR(36) NOT NULL,
    old_status VARCHAR(50) NULL,
    new_status VARCHAR(50) NOT NULL,
    changed_by CHAR(36) NOT NULL,
    changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    remarks TEXT NULL,
    CONSTRAINT fk_lead_status_history_lead FOREIGN KEY (lead_id) REFERENCES leads(lead_id) ON DELETE CASCADE,
    CONSTRAINT fk_lead_status_history_changed_by FOREIGN KEY (changed_by) REFERENCES employees(employee_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 14. SETTINGS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS company_settings (
    company_setting_id CHAR(36) PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL,
    tagline VARCHAR(255) NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    website VARCHAR(255) NULL,
    address TEXT NULL,
    city VARCHAR(100) NULL,
    state VARCHAR(100) NULL,
    country VARCHAR(100) NOT NULL,
    pincode VARCHAR(20) NULL,
    working_days JSON NOT NULL,
    working_hours_start TIME NOT NULL,
    working_hours_end TIME NOT NULL,
    timezone VARCHAR(100) NOT NULL,
    date_format VARCHAR(30) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_company_settings UNIQUE (company_setting_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO company_settings (
    company_setting_id, company_name, tagline, email, phone, website,
    address, city, state, country, pincode, working_days,
    working_hours_start, working_hours_end, timezone, date_format, currency
) VALUES (
    'cs000000-0000-4000-8000-000000000001',
    'ConnectX EMS Pvt. Ltd.',
    'Empowering Enterprises',
    'contact@connectx.com',
    '+91 9876543210',
    'www.connectx.com',
    '123, Tech Park, Sector 21, Gurugram, Haryana - 122001',
    'Gurugram',
    'Haryana',
    'India',
    '122001',
    '[\"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\"]',
    '09:00:00',
    '18:00:00',
    'Asia/Kolkata',
    'DD-MMM-YYYY',
    'INR'
);

CREATE TABLE IF NOT EXISTS settings_user_preferences (
    user_preference_id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    theme ENUM('light', 'dark', 'system') NOT NULL DEFAULT 'system',
    notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    email_notifications BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT uq_user_preferences UNIQUE (user_id),
    CONSTRAINT fk_pref_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 15. NOTIFICATIONS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
    notification_id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('Success', 'Warning', 'Info', 'Error') NOT NULL DEFAULT 'Info',
    category ENUM('leave', 'attendance', 'sales', 'employee', 'payroll', 'task', 'system') NOT NULL DEFAULT 'system',
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    is_archived BOOLEAN NOT NULL DEFAULT FALSE,
    link VARCHAR(500) NULL,
    read_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_notification_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO notifications (notification_id, user_id, title, message, type, category) VALUES
('n1000000-0000-4000-8000-000000000001', 'u1000000-0000-4000-8000-000000000001', 'Welcome to ConnectX', 'System has been deployed and initialized successfully.', 'Success', 'system');

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- End of ConnectX EMS Database Migration
-- ============================================================
