require('dotenv').config();
const pool = require('../config/database');

const SAMPLE_TASKS = [
  ['Build Login Page', 'Create a responsive login page with form validation and error handling', 'Pending'],
  ['Setup Database', 'Configure MySQL database and create necessary tables with indexes', 'In Progress'],
  ['API Integration', 'Integrate frontend with backend REST APIs for task management', 'Pending'],
  ['Design Dashboard UI', 'Build a colorful, modern dashboard with stats, search, and filters', 'Completed'],
  ['Write Unit Tests', 'Add Jest and Supertest coverage for all task API endpoints', 'Pending'],
  ['User Authentication', 'Implement JWT-based login, registration, and protected routes', 'In Progress'],
  ['Performance Optimization', 'Optimize API queries, add caching, and improve page load times', 'Completed'],
  ['Documentation', 'Write README, API docs, and setup guides for developers', 'In Progress'],
  ['Mobile Responsive Layout', 'Ensure all pages work smoothly on phones and tablets', 'Completed'],
  ['Deploy to Production', 'Configure Docker, CI/CD pipeline, and cloud deployment', 'Pending'],
];

async function seed() {
  const connection = await pool.getConnection();
  try {
    await connection.query('DELETE FROM tasks');
    await connection.query(
      'INSERT INTO tasks (title, description, status) VALUES ?',
      [SAMPLE_TASKS]
    );

    const [rows] = await connection.query(
      'SELECT status, COUNT(*) AS count FROM tasks GROUP BY status'
    );

    console.log('✅ Seeded 10 tasks successfully!\n');
    rows.forEach(({ status, count }) => {
      console.log(`   ${status}: ${count}`);
    });
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  } finally {
    connection.release();
    pool.end();
  }
}

seed();
