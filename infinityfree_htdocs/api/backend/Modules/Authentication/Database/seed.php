<?php

/**
 * Seed demo users for the Authentication module.
 *
 * Mirrors Frontend/src/features/auth/mock/mockUsers.js
 *
 * Usage: php Modules/Authentication/Database/seed.php
 */

$composerAutoload = __DIR__ . '/../../../vendor/autoload.php';
require file_exists($composerAutoload)
    ? $composerAutoload
    : __DIR__ . '/../../../bootstrap/autoload.php';

use Modules\Authentication\Repositories\UserRepository;

$demoUsers = [
    [
        'username'    => 'admin',
        'email'       => 'admin@connectx.com',
        'name'        => 'Harshit Goel',
        'designation' => 'Administrator',
        'role'        => 'ADMIN',
        'status'      => 'Active',
    ],
    [
        'username'    => 'sakshi.hr',
        'email'       => 'sakshi@connectx.com',
        'name'        => 'Sakshi Bansal',
        'designation' => 'HR Manager',
        'role'        => 'HR',
        'status'      => 'Active',
    ],
    [
        'username'    => 'gaurav.asm',
        'email'       => 'gaurav@connectx.com',
        'name'        => 'Gaurav Kumar',
        'designation' => 'Area Sales Manager',
        'role'        => 'ASM',
        'status'      => 'Active',
    ],
    [
        'username'    => 'nisha.se',
        'email'       => 'nisha@connectx.com',
        'name'        => 'Nisha Barnwal',
        'designation' => 'Sales Executive',
        'role'        => 'SALES_EXECUTIVE',
        'status'      => 'Active',
    ],
    [
        'username'    => 'niyati.se',
        'email'       => 'niyati@connectx.com',
        'name'        => 'Niyati Kansal',
        'designation' => 'Sales Executive',
        'role'        => 'SALES_EXECUTIVE',
        'status'      => 'Active',
    ],
];

$password = 'ConnectX@123';
$repo = new UserRepository();

foreach ($demoUsers as $user) {
    if ($repo->findByEmail($user['email'])) {
        echo "Skipped (exists): {$user['email']}\n";
        continue;
    }
    $repo->create(array_merge($user, ['password' => password_hash($password, PASSWORD_BCRYPT)]));
    echo "Created: {$user['email']} / {$password}\n";
}

echo "Done.\n";
