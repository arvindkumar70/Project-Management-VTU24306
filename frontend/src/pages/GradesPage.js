import React, { useState } from 'react';
import '../styles/College.css';

const GradesPage = () => {
  const [grades] = useState([
    {
      courseCode: 'CS101',
      courseTitle: 'Data Structures',
      semester: 4,
      grade: 'A',
      gradePoints: 4.0,
      percentage: 95,
      status: 'PASS'
    },
    {
      courseCode: 'CS102',
      courseTitle: 'Database Management',
      semester: 4,
      grade: 'A-',
      gradePoints: 3.7,
      percentage: 92,
      status: 'PASS'
    },
    {
      courseCode: 'CS103',
      courseTitle: 'Web Development',
      semester: 4,
      grade: 'B+',
      gradePoints: 3.3,
      percentage: 88,
      status: 'PASS'
    },
    {
      courseCode: 'CS104',
      courseTitle: 'Operating Systems',
      semester: 4,
      grade: 'A',
      gradePoints: 4.0,
      percentage: 94,
      status: 'PASS'
    },
    {
      courseCode: 'CS105',
      courseTitle: 'Software Engineering',
      semester: 4,
      grade: 'B',
      gradePoints: 3.0,
      percentage: 85,
      status: 'PASS'
    }
  ]);

  const cumulativeGPA = 3.8;
  const totalCredits = 15;
  const completedCredits = 60;

  return (
    <div className="college-page">
      <div className="page-header">
        <h1>📊 My Grades</h1>
        <p>Academic Performance & Transcript</p>
      </div>

      <div className="grades-summary">
        <div className="summary-card">
          <h3>Cumulative GPA</h3>
          <p className="big-number">{cumulativeGPA}</p>
          <p className="subtext">Out of 4.0</p>
        </div>
        <div className="summary-card">
          <h3>Total Credits</h3>
          <p className="big-number">{totalCredits}</p>
          <p className="subtext">Current Semester</p>
        </div>
        <div className="summary-card">
          <h3>Completed Credits</h3>
          <p className="big-number">{completedCredits}</p>
          <p className="subtext">Total</p>
        </div>
      </div>

      <div className="grades-table-container">
        <h2>Semester 4 Grades</h2>
        <table className="grades-table">
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Title</th>
              <th>Grade</th>
              <th>Grade Points</th>
              <th>Percentage</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((grade, index) => (
              <tr key={index}>
                <td><strong>{grade.courseCode}</strong></td>
                <td>{grade.courseTitle}</td>
                <td><span className="grade-badge">{grade.grade}</span></td>
                <td>{grade.gradePoints}</td>
                <td>{grade.percentage}%</td>
                <td><span className="status-badge status-pass">{grade.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="document-actions">
        <button className="btn btn-primary">📄 Download Transcript</button>
        <button className="btn btn-primary">🖨️ Print Grades</button>
      </div>
    </div>
  );
};

export default GradesPage;
