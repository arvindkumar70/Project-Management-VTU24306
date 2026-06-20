import React, { useState } from 'react';
import '../styles/College.css';

const AttendancePage = () => {
  const [courses] = useState([
    {
      id: 1,
      courseCode: 'CS101',
      courseTitle: 'Data Structures',
      total: 30,
      present: 29,
      absent: 1,
      leave: 0,
      percentage: 96.67
    },
    {
      id: 2,
      courseCode: 'CS102',
      courseTitle: 'Database Management',
      total: 30,
      present: 27,
      absent: 2,
      leave: 1,
      percentage: 90.0
    },
    {
      id: 3,
      courseCode: 'CS103',
      courseTitle: 'Web Development',
      total: 28,
      present: 26,
      absent: 1,
      leave: 1,
      percentage: 92.86
    }
  ]);

  const overall = 93.18;

  return (
    <div className="college-page">
      <div className="page-header">
        <h1>✓ Attendance Record</h1>
        <p>Track your class attendance</p>
      </div>

      <div className="overall-attendance">
        <h2>Overall Attendance</h2>
        <div className="attendance-circle">
          <div className="circle-value">{overall}%</div>
          <p>Average attendance</p>
        </div>
      </div>

      <div className="attendance-cards-grid">
        {courses.map(course => (
          <div key={course.id} className="attendance-card">
            <h3>{course.courseCode}</h3>
            <p className="course-title">{course.courseTitle}</p>
            
            <div className="attendance-stats">
              <div className="stat">
                <span className="stat-label">Total Classes</span>
                <span className="stat-value">{course.total}</span>
              </div>
              <div className="stat present">
                <span className="stat-label">Present</span>
                <span className="stat-value">{course.present}</span>
              </div>
              <div className="stat absent">
                <span className="stat-label">Absent</span>
                <span className="stat-value">{course.absent}</span>
              </div>
              <div className="stat leave">
                <span className="stat-label">Leave</span>
                <span className="stat-value">{course.leave}</span>
              </div>
            </div>

            <div className="attendance-percentage">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${course.percentage}%` }}></div>
              </div>
              <p className="percentage-text">{course.percentage}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendancePage;
