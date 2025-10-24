import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { gradeAPI } from '../services/api';
import { toast } from 'react-toastify';
import { getGradeColor, calculateAverage } from '../utils/helpers';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    try {
      const { data } = await gradeAPI.getByStudent(user.profile.id);
      setGrades(data);
    } catch (error) {
      toast.error('Failed to fetch grades');
    } finally {
      setLoading(false);
    }
  };

  const average = calculateAverage(grades);

  return (
    <div className="dashboard" role="application" aria-label="Student Dashboard">
      <aside className="sidebar" role="navigation" aria-label="Student navigation">
        <header className="sidebar-header">
          <h2>Student Portal</h2>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{user.profile?.name}</p>
        </header>
        <nav>
          <ul className="sidebar-nav">
            <li><a href="#grades" aria-describedby="grades-link-help">My Grades</a></li>
            <li><a href="#profile" aria-describedby="profile-link-help">Profile</a></li>
            <li><button onClick={logout} aria-describedby="logout-button-help">Logout</button></li>
          </ul>
          <div id="grades-link-help" className="sr-only">Navigate to your grades section</div>
          <div id="profile-link-help" className="sr-only">Navigate to your profile section</div>
          <div id="logout-button-help" className="sr-only">Click to log out of your account</div>
        </nav>
      </aside>

      <main className="main-content" role="main" aria-labelledby="dashboard-title">
        <header className="dashboard-header">
          <h1 id="dashboard-title">Welcome back, {user.profile?.name}!</h1>
          <p>Roll No: {user.profile?.roll_no} | Class: {user.profile?.class}</p>
        </header>

        <section className="cards-grid" aria-labelledby="stats-section-title">
          <h2 id="stats-section-title" className="sr-only">Academic Statistics</h2>
          <article className="card stat-card">
            <div>
              <h3>Total Subjects</h3>
              <div className="stat-number" aria-label={`${grades.length} subjects`}>{grades.length}</div>
            </div>
          </article>
          <article className="card stat-card">
            <div>
              <h3>Average Marks</h3>
              <div className="stat-number" aria-label={`Average marks: ${average}`}>{average}</div>
            </div>
          </article>
        </section>

        <section className="table-container" aria-labelledby="grades-table-title">
          <h2 id="grades-table-title" style={{ marginBottom: '20px', color: 'var(--primary)' }}>My Grades</h2>

          {loading ? (
            <p aria-live="polite">Loading grades...</p>
          ) : grades.length === 0 ? (
            <p>No grades available yet.</p>
          ) : (
            <table role="table" aria-label="Student grades table">
              <thead>
                <tr role="row">
                  <th role="columnheader" scope="col">Subject</th>
                  <th role="columnheader" scope="col">Code</th>
                  <th role="columnheader" scope="col">Credits</th>
                  <th role="columnheader" scope="col">Marks</th>
                  <th role="columnheader" scope="col">Grade</th>
                  <th role="columnheader" scope="col">Teacher</th>
                  <th role="columnheader" scope="col">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((grade) => (
                  <tr key={grade.id} role="row">
                    <td role="cell">{grade.subject_name}</td>
                    <td role="cell">{grade.subject_code}</td>
                    <td role="cell">{grade.credits}</td>
                    <td role="cell">{parseFloat(grade.marks).toFixed(2)}</td>
                    <td role="cell">
                      <span
                        className="grade-badge"
                        style={{ backgroundColor: getGradeColor(grade.grade) }}
                        aria-label={`Grade: ${grade.grade}`}
                      >
                        {grade.grade}
                      </span>
                    </td>
                    <td role="cell">{grade.teacher_name || 'N/A'}</td>
                    <td role="cell">{grade.remarks || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
