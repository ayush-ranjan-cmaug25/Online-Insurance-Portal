-- Disable foreign key checks to allow truncation
SET FOREIGN_KEY_CHECKS = 0;

-- Truncate tables dependent on users
TRUNCATE TABLE payments;
TRUNCATE TABLE user_policies;

-- Truncate users table (in case it wasn't fully cleared)
TRUNCATE TABLE users;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;
