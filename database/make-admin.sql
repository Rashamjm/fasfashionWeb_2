-- Make a user an admin
-- Replace 'user@example.com' with the email of the account you want to make admin

UPDATE profiles
SET is_admin = TRUE
WHERE email = 'user@example.com';
