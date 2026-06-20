import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/College.css';

const CollegeDashboard = () => {
  const [studentInfo] = useState({
    rollNumber: 'CSE-2022-001',
    name: 'John Doe',
    semester: 4,
    gpa: 3.85,
    program: 'Bachelor of Computer Science',
    status: 'ACTIVE'
  });

  const [stats] = useState({
    enrolledCourses: 5,
    pendingAssignments: 3,
    upcomingExams: 2,
    pendingFees: 1,
    totalCredits: 12,
    attendance: 92
  });

  return (
    <div className="college-dashboard">
      <div className="dashboard-header">
        <h1>📚 College Management Portal</h1>
        <p>Welcome, {studentInfo.name}</p>
      </div>

      <div className="student-info-card">
        <h2>Your Information</h2>
        <div className="info-grid">
          <div className="info-item">
            <label>Roll Number:</label>
            <span>{studentInfo.rollNumber}</span>
          </div>
          <div className="info-item">
            <label>Program:</label>
            <span>{studentInfo.program}</span>
          </div>
          <div className="info-item">
            <label>Semester:</label>
            <span>{studentInfo.semester}</span>
          </div>
          <div className="info-item">
            <label>GPA:</label>
            <span className="gpa-badge">{studentInfo.gpa}</span>
          </div>
          <div className="info-item">
            <label>Status:</label>
            <span className="status-active">{studentInfo.status}</span>
          </div>
          <div className="info-item">
            <label>Attendance:</label>
            <span className="attendance-badge">{stats.attendance}%</span>
          </div>
        </div>
      </div>

      <div className="quick-stats">
        <div className="stat-box courses">
          <div className="stat-icon">📖</div>
          <div className="stat-content">
            <h3>Enrolled Courses</h3>
            <p className="stat-number">{stats.enrolledCourses}</p>
            <Link to="/courses">View Courses →</Link>
          </div>
        </div>

        <div className="stat-box assignments">
          <div className="stat-icon">✍️</div>
          <div className="stat-content">
            <h3>Pending Assignments</h3>
            <p className="stat-number">{stats.pendingAssignments}</p>
            <Link to="/assignments">View All →</Link>
          </div>
        </div>

        <div className="stat-box exams">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>Upcoming Exams</h3>
            <p className="stat-number">{stats.upcomingExams}</p>
            <Link to="/exams">View Schedule →</Link>
          </div>
        </div>

        <div className="stat-box fees">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Pending Fees</h3>
            <p className="stat-number">{stats.pendingFees}</p>
            <Link to="/fees">View Details →</Link>
          </div>
        </div>
      </div>

      <div className="recent-announcements">
        <h2>📢 Recent Announcements</h2>
        <div className="announcements-list">
          <div className="announcement-card">
            <span className="priority-high">High Priority</span>
            <h4>Midterm Exams Schedule Released</h4>
            <p>Midterm exams will be conducted from Oct 15-30. Check your exam schedule.</p>
            <small>2 hours ago</small>
          </div>
          <div className="announcement-card">
            <span className="priority-normal">Normal</span>
            <h4>Library Extended Hours</h4>
            <p>The library will remain open until 10 PM during exam season.</p>
            <small>1 day ago</small>
          </div>
          <div className="announcement-card">
            <span className="priority-normal">Normal</span>
            <h4>Course Registration Extended</h4>
            <p>Course registration deadline extended to Oct 20. Register now!</p>
            <small>3 days ago</small>
          </div>
        </div>
      </div>

      <div className="quick-links">
        <h2>Quick Links</h2>
        <div className="links-grid">
          <Link to="/grades" className="quick-link">📊 View Grades</Link>
          <Link to="/transcript" className="quick-link">📄 Download Transcript</Link>
          <Link to="/attendance" className="quick-link">✓ Check Attendance</Link>
          <Link to="/documents" className="quick-link">📁 My Documents</Link>
          <Link to="/payments" className="quick-link">💳 Payment Status</Link>
          <Link to="/profile" className="quick-link">👤 Edit Profile</Link>
        </div>
      </div>
    </div>
  );
};

export default CollegeDashboard;
