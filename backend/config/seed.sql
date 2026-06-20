-- Seed 10 sample tasks (safe to re-run: clears existing tasks first)
USE task_management;

DELETE FROM tasks;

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
