-- ====================================================================
-- CONNECTX EMS - ULTRA SAFE DATABASE PATCH (ZERO INSERT STATEMENTS)
-- Compatible with all MySQL / MariaDB versions (phpMyAdmin)
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Ensure USERS Table & Structure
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
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Optional: Add ASM / Territory columns to territories table ONLY IF NEEDED
-- (Run this if you want direct ASM column inside territories)
-- ALTER TABLE territories ADD COLUMN assigned_asm_employee_id CHAR(36) NULL;
-- ALTER TABLE territories ADD COLUMN monthly_target DECIMAL(15, 2) NOT NULL DEFAULT 0.00;

SET FOREIGN_KEY_CHECKS = 1;
