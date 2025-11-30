-- Create Database
CREATE DATABASE IF NOT EXISTS quick_insure_db;
USE quick_insure_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    full_name VARCHAR(100),
    role ENUM('ROLE_ADMIN', 'ROLE_CUSTOMER') NOT NULL
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
    category_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT
);

-- Policies Table
CREATE TABLE IF NOT EXISTS policies (
    policy_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    policy_name VARCHAR(100) NOT NULL,
    category_id BIGINT,
    premium_amount DECIMAL(10, 2) NOT NULL,
    coverage_amount DECIMAL(15, 2) NOT NULL,
    description TEXT,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- User Policies (Purchased)
CREATE TABLE IF NOT EXISTS user_policies (
    user_policy_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    policy_id BIGINT,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE', 'EXPIRED', 'CANCELLED') DEFAULT 'ACTIVE',
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (policy_id) REFERENCES policies(policy_id)
);

-- Payments Table
CREATE TABLE IF NOT EXISTS payments (
    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_policy_id BIGINT,
    amount DECIMAL(10, 2) NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('SUCCESS', 'FAILED') NOT NULL,
    transaction_id VARCHAR(100),
    FOREIGN KEY (user_policy_id) REFERENCES user_policies(user_policy_id)
);

-- DUMMY DATA

-- Users
INSERT IGNORE INTO users (username, password, email, full_name, role) VALUES
('ayush', '$2a$10$buWLeNgQOSM4PoThn8RZ2epljleKByjrjty0vgn3VMLwGpPHz/G7S', 'ayush@admin.com', 'Ayush Ranjan', 'ROLE_ADMIN'),
('isha_puranik', '$2a$10$4QOLh/M6z83zjA5hytChcusyEeMnzhQVliyzdAB7niD/Pb5CQ26qS', 'isha@admin.com', 'Isha Puranik', 'ROLE_ADMIN'),
('heramb_shinde', '$2a$10$fIbFD4CrWcFp.e/1spW1KuZIgjvhmyyKFk3EwSwoo03koL20qhKU2', 'heramb@admin.com', 'Heramb Shinde', 'ROLE_ADMIN'),
('customer1', '$2a$10$tqYtvgsp9fayWQcrjRlJzOgkDFGl6S5ZvOFvHprSLZvI1ecEbYwYu', 'c1@customer.com', 'Customer1', 'ROLE_CUSTOMER'),
('customer2', '$2a$10$h6ZxvfmS0X84feFB9ZTGm.i93a4NBlU4BPFOMgQofz3soK2DCpxAS', 'c2@customer.com', 'Customer2', 'ROLE_CUSTOMER'),
('customer3', '$2a$10$//lENdmvrSLiQfu4VBiHduIxc.WUAraGFQjY.Ry71hJNVcyqG7fDm', 'c3@customer.com', 'Customer3', 'ROLE_CUSTOMER'),
('customer4', '$2a$10$w1c3o9gANxigrcOG/TfmhOyDq1IUyNOqMwZLPC1JAYbBCzbRbVGiW', 'c4@customer.com', 'Customer4', 'ROLE_CUSTOMER'),
('customer5', '$2a$10$2EqGai.AIQVgHK4eYcv/Be3TJnXnkQ3Qi0xxuBc9L.vG3U.3YcgGC', 'c5@customer.com', 'Customer5', 'ROLE_CUSTOMER');

-- Categories
INSERT IGNORE INTO categories (name, description) VALUES
('Life', 'Life insurance policies'),
('Health', 'Medical and health insurance'),
('Vehicle', 'Car and bike insurance'),
('Home', 'Home and property insurance'),
('Travel', 'Travel insurance');

-- Policies
INSERT IGNORE INTO policies (policy_name, category_id, premium_amount, coverage_amount, description) VALUES
('Term Life Secure', 1, 500.00, 100000.00, 'Basic term life insurance.'),
('Whole Life Plus', 1, 1200.00, 250000.00, 'Whole life coverage with benefits.'),
('Health Guard Gold', 2, 300.00, 50000.00, 'Comprehensive health coverage.'),
('Family Health Floater', 2, 550.00, 100000.00, 'Health coverage for the whole family.'),
('Auto Protect Basic', 3, 200.00, 20000.00, 'Third-party liability only.'),
('Auto Protect Premium', 3, 600.00, 50000.00, 'Comprehensive car insurance.'),
('Home Sweet Home', 4, 150.00, 200000.00, 'Fire and theft protection for home.'),
('Property Shield', 4, 250.00, 500000.00, 'Complete property protection.'),
('Travel Safe', 5, 50.00, 10000.00, 'Domestic travel insurance.'),
('Global Voyager', 5, 120.00, 50000.00, 'International travel insurance.');

-- User Policies
-- Updated to reference customers (IDs 4-8) instead of Admins (IDs 1-3)
INSERT IGNORE INTO user_policies (user_id, policy_id, start_date, end_date, status) VALUES
(4, 3, '2023-01-01', '2024-01-01', 'ACTIVE'),
(4, 5, '2023-05-15', '2024-05-15', 'ACTIVE'),
(5, 1, '2022-11-20', '2032-11-20', 'ACTIVE'),
(6, 7, '2023-08-01', '2024-08-01', 'ACTIVE'),
(7, 9, '2023-12-01', '2023-12-15', 'EXPIRED');

-- Payments
INSERT IGNORE INTO payments (user_policy_id, amount, status, transaction_id) VALUES
(1, 300.00, 'SUCCESS', 'TXN123456789'),
(2, 200.00, 'SUCCESS', 'TXN987654321'),
(3, 500.00, 'SUCCESS', 'TXN456123789'),
(4, 150.00, 'SUCCESS', 'TXN789123456'),
(5, 50.00, 'SUCCESS', 'TXN321654987');

SELECT * FROM USERS;
