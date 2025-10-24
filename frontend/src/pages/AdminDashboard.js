import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentAPI, teacherAPI, subjectAPI, gradeAPI } from '../services/api';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    subjects: 0,
    grades: 0,
  });
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentsRes, teachersRes, subjectsRes, gradesRes] = await Promise.all([
        studentAPI.getAll(),
        teacherAPI.getAll(),
        subjectAPI.getAll(),
        gradeAPI.getAll(),
      ]);

      setStudents(studentsRes.data);
      setTeachers(teachersRes.data);
      setSubjects(subjectsRes.data);

      setStats({
        students: studentsRes.data.length,
        teachers: teachersRes.data.length,
        subjects: subjectsRes.data.length,
        grades: gradesRes.data.length,
      });
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentAPI.delete(id);
        toast.success('Student deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete student');
      }
    }
  };

  const handleDeleteTeacher = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await teacherAPI.delete(id);
        toast.success('Teacher deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete teacher');
      }
    }
  };

  return (
    <div className="dashboard" role="application" aria-label="Admin Dashboard">
      <aside className="sidebar" role="navigation" aria-label="Admin navigation">
        <header className="sidebar-header">
          <h2>Admin Portal</h2>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{user.email}</p>
        </header>
        <nav>
          <ul className="sidebar-nav">
            <li>
              <button
                onClick={() => setActiveTab('overview')}
                aria-describedby="overview-button-help"
              >
                Overview
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('students')}
                aria-describedby="students-button-help"
              >
                Students
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('teachers')}
                aria-describedby="teachers-button-help"
              >
                Teachers
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('subjects')}
                aria-describedby="subjects-button-help"
              >
                Subjects
              </button>
            </li>
            <li>
              <button
                onClick={logout}
                aria-describedby="logout-button-help"
              >
                Logout
              </button>
            </li>
          </ul>
          <div id="overview-button-help" className="sr-only">Navigate to system overview</div>
          <div id="students-button-help" className="sr-only">Navigate to students management</div>
          <div id="teachers-button-help" className="sr-only">Navigate to teachers management</div>
          <div id="subjects-button-help" className="sr-only">Navigate to subjects management</div>
          <div id="logout-button-help" className="sr-only">Click to log out of your account</div>
        </nav>
      </aside>

      <main className="main-content" role="main" aria-labelledby="dashboard-title">
        <header className="dashboard-header">
          <h1 id="dashboard-title">Welcome back, Administrator!</h1>
          <p>Full system access and management</p>
        </header>

        {activeTab === 'overview' && (
          <>
            <section className="cards-grid" aria-labelledby="stats-section-title">
              <h2 id="stats-section-title" className="sr-only">System Statistics</h2>
              <article className="card stat-card">
                <div>
                  <h3>Total Students</h3>
                  <div className="stat-number" aria-label={`${stats.students} students`}>{stats.students}</div>
                </div>
              </article>
              <article className="card stat-card">
                <div>
                  <h3>Total Teachers</h3>
                  <div className="stat-number" aria-label={`${stats.teachers} teachers`}>{stats.teachers}</div>
                </div>
              </article>
              <article className="card stat-card">
                <div>
                  <h3>Total Subjects</h3>
                  <div className="stat-number" aria-label={`${stats.subjects} subjects`}>{stats.subjects}</div>
                </div>
              </article>
              <article className="card stat-card">
                <div>
                  <h3>Total Grades</h3>
                  <div className="stat-number" aria-label={`${stats.grades} grades`}>{stats.grades}</div>
                </div>
              </article>
            </section>

            <article className="card">
              <h3>System Overview</h3>
              <p>Welcome to the admin dashboard. Use the sidebar to navigate between different sections.</p>
              <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
                <li>Manage students, teachers, and subjects</li>
                <li>View all grades and reports</li>
                <li>Monitor system statistics</li>
              </ul>
            </article>
          </>
        )}

        {activeTab === 'students' && (
          <section className="table-container" aria-labelledby="students-table-title">
            <h2 id="students-table-title" style={{ marginBottom: '20px', color: 'var(--primary)' }}>All Students</h2>
            <table role="table" aria-label="All students table">
              <thead>
                <tr role="row">
                  <th role="columnheader" scope="col">ID</th>
                  <th role="columnheader" scope="col">Roll No</th>
                  <th role="columnheader" scope="col">Name</th>
                  <th role="columnheader" scope="col">Class</th>
                  <th role="columnheader" scope="col">Email</th>
                  <th role="columnheader" scope="col">Phone</th>
                  <th role="columnheader" scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} role="row">
                    <td role="cell">{student.id}</td>
                    <td role="cell">{student.roll_no}</td>
                    <td role="cell">{student.name}</td>
                    <td role="cell">{student.class}</td>
                    <td role="cell">{student.email}</td>
                    <td role="cell">{student.phone}</td>
                    <td role="cell">
                      <button
                        onClick={() => handleDeleteStudent(student.id)}
                        className="btn btn-danger"
                        style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                        aria-describedby={`delete-student-${student.id}-help`}
                      >
                        Delete
                      </button>
                      <div id={`delete-student-${student.id}-help`} className="sr-only">
                        Delete student {student.name} with roll number {student.roll_no}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === 'teachers' && (
          <section className="table-container" aria-labelledby="teachers-table-title">
            <h2 id="teachers-table-title" style={{ marginBottom: '20px', color: 'var(--primary)' }}>All Teachers</h2>
            <table role="table" aria-label="All teachers table">
              <thead>
                <tr role="row">
                  <th role="columnheader" scope="col">ID</th>
                  <th role="columnheader" scope="col">Name</th>
                  <th role="columnheader" scope="col">Email</th>
                  <th role="columnheader" scope="col">Phone</th>
                  <th role="columnheader" scope="col">Specialization</th>
                  <th role="columnheader" scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id} role="row">
                    <td role="cell">{teacher.id}</td>
                    <td role="cell">{teacher.name}</td>
                    <td role="cell">{teacher.email}</td>
                    <td role="cell">{teacher.phone}</td>
                    <td role="cell">{teacher.specialization}</td>
                    <td role="cell">
                      <button
                        onClick={() => handleDeleteTeacher(teacher.id)}
                        className="btn btn-danger"
                        style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                        aria-describedby={`delete-teacher-${teacher.id}-help`}
                      >
                        Delete
                      </button>
                      <div id={`delete-teacher-${teacher.id}-help`} className="sr-only">
                        Delete teacher {teacher.name}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === 'subjects' && (
          <section className="table-container" aria-labelledby="subjects-table-title">
            <h2 id="subjects-table-title" style={{ marginBottom: '20px', color: 'var(--primary)' }}>All Subjects</h2>
            <table role="table" aria-label="All subjects table">
              <thead>
                <tr role="row">
                  <th role="columnheader" scope="col">ID</th>
                  <th role="columnheader" scope="col">Code</th>
                  <th role="columnheader" scope="col">Name</th>
                  <th role="columnheader" scope="col">Credits</th>
                  <th role="columnheader" scope="col">Teacher</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((subject) => (
                  <tr key={subject.id} role="row">
                    <td role="cell">{subject.id}</td>
                    <td role="cell">{subject.code}</td>
                    <td role="cell">{subject.name}</td>
                    <td role="cell">{subject.credits}</td>
                    <td role="cell">{subject.teacher_name || 'Not Assigned'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
