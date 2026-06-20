-- Task Management Portal Database Schema

CREATE DATABASE IF NOT EXISTS task_management;
USE task_management;

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('Pending', 'In Progress', 'Completed') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert 10 sample tasks
INSERT INTO tasks (title, description, status) VALUES
('Build Login Page', 'Create a responsive login page with form validation and error handling', 'Pending'),
('Setup Database', 'Configure MySQL database and create necessary tables with indexes', 'In Progress'),
('API Integration', 'Integrate frontend with backend REST APIs for task management', 'Pending'),
('Design Dashboard UI', 'Build a colorful, modern dashboard with stats, search, and filters', 'Completed'),
('Write Unit Tests', 'Add Jest and Supertest coverage for all task API endpoints', 'Pending'),
('User Authentication', 'Implement JWT-based login, registration, and protected routes', 'In Progress'),
('Performance Optimization', 'Optimize API queries, add caching, and improve page load times', 'Completed'),
('Documentation', 'Write README, API docs, and setup guides for developers', 'In Progress'),
('Mobile Responsive Layout', 'Ensure all pages work smoothly on phones and tablets', 'Completed'),
('Deploy to Production', 'Configure Docker, CI/CD pipeline, and cloud deployment', 'Pending');
