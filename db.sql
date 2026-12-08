-- Create database
CREATE DATABASE IF NOT EXISTS oscars_vault
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE oscars_vault;

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(20) NOT NULL,
  year INT NOT NULL,
  username VARCHAR(100) NOT NULL,
  review_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
