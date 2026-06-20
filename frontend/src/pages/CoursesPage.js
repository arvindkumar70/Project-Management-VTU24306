import React, { useState } from 'react';
import '../styles/College.css';

const CoursesPage = () => {
  const [courses] = useState([
    {
      id: 1,
      code: 'CS101',
      title: 'Data Structures',
      instructor: 'Dr. Smith',
      credits: 3,
      semester: 4,
      status: 'ACTIVE',
      grade: 'A',
      attendance: 95,
      classTime: 'MWF 10:00 AM'
    },
    {
      id: 2,
      code: 'CS102',
      title: 'Database Management',
      instructor: 'Prof. Johnson',
      credits: 4,
      semester: 4,
      status: 'ACTIVE',
      grade: 'A-',
      attendance: 92,
      classTime: 'TuTh 2:00 PM'
    },
    {
      id: 3,
      code: 'CS103',
      title: 'Web Development',
      instructor: 'Dr. Williams',
      credits: 3,
      semester: 4,
      status: 'ACTIVE',
      grade: 'B+',
      attendance: 88,
      classTime: 'MWF 1:00 PM'
    },
  ]);

  return (
    <div className="college-page">
      <div className="page-header">
        <h1>📖 My Courses</h1>
        <p>Semester 4 | 5 Enrolled Courses</p>
      </div>

      <div className="courses-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <h3>{course.code}</h3>
              <span className="credits-badge">{course.credits} Credits</span>
            </div>
            <h4>{course.title}</h4>
            <p className="instructor">👨‍🏫 {course.instructor}</p>
            <div className="course-details">
              <div className="detail">
                <span className="label">Class Time:</span>
                <span className="value">{course.classTime}</span>
              </div>
              <div className="detail">
                <span className="label">Attendance:</span>
                <span className={`value attendance-${course.attendance > 90 ? 'high' : 'low'}`}>{course.attendance}%</span>
              </div>
              <div className="detail">
                <span className="label">Current Grade:</span>
                <span className="value grade-badge">{course.grade}</span>
              </div>
            </div>
            <div className="course-actions">
              <button className="btn btn-small">View Materials</button>
              <button className="btn btn-small">Join Class</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
