CREATE DATABASE portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE portfolio_db;

CREATE TABLE contact_messages (
	id INT AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR(100) NOT NULL,
	email VARCHAR(254) NOT NULL,
	message TEXT NOT NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Example CRUD queries for the contact form table.
INSERT INTO contact_messages (name, email, message)
VALUES ('Sample Visitor', 'sample@example.com', 'Hello from the portfolio.');

SELECT id, name, email, message, created_at FROM contact_messages;

UPDATE contact_messages
SET message = 'Updated sample message.'
WHERE email = 'sample@example.com';

DELETE FROM contact_messages
WHERE email = 'sample@example.com';
