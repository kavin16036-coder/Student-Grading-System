import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { gradeAPI, studentAPI, subjectAPI } from '../services/api';
import { toast } from 'react-toastify';
import { getGradeColor, getCurrentAcademicYear, getCurrentSemester } from '../utils/helpers';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    subjectId: '',
    marks: '',
    remarks: '',
    semester: getCurrentSemester(),
    academicYear: getCurrentAcademicYear(),
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentsRes, subjectsRes] = await Promise.all([
        studentAPI.getAll(),
        subjectAPI.getAll(),
      ]);
      setStudents(studentsRes.data);
      setSubjects(subjectsRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await gradeAPI.createOrUpdate(formData);
      toast.success('Grade saved successfully!');
      setShowModal(false);
      setFormData({
        studentId: '',
        subjectId: '',
        marks: '',
        remarks: '',
        semester: getCurrentSemester(),
        academicYear: getCurrentAcademicYear(),
      });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save grade');
    }
  };

  return (
    <div className="dashboard" role="application" aria-label="Teacher Dashboard">
      <aside className="sidebar" role="navigation" aria-label="Teacher navigation">
        <header className="sidebar-header">
          <h2>Teacher Portal</h2>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{user.profile?.name}</p>
        </header>
        <nav>
          <ul className="sidebar-nav">
            <li><a href="#grades" aria-describedby="grades-link-help">Manage Grades</a></li>
            <li><a href="#students" aria-describedby="students-link-help">Students</a></li>
            <li><a href="#subjects" aria-describedby="subjects-link-help">Subjects</a></li>
            <li><button onClick={logout} aria-describedby="logout-button-help">Logout</button></li>
          </ul>
          <div id="grades-link-help" className="sr-only">Navigate to grade management section</div>
          <div id="students-link-help" className="sr-only">Navigate to students list</div>
          <div id="subjects-link-help" className="sr-only">Navigate to subjects list</div>
          <div id="logout-button-help" className="sr-only">Click to log out of your account</div>
        </nav>
      </aside>

      <main className="main-content" role="main" aria-labelledby="dashboard-title">
        <header className="dashboard-header">
          <h1 id="dashboard-title">Welcome back, {user.profile?.name}!</h1>
          <p>Specialization: {user.profile?.specialization}</p>
        </header>

        <section className="cards-grid" aria-labelledby="stats-section-title">
          <h2 id="stats-section-title" className="sr-only">Teaching Statistics</h2>
          <article className="card stat-card">
            <div>
              <h3>Total Students</h3>
              <div className="stat-number" aria-label={`${students.length} students`}>{students.length}</div>
            </div>
          </article>
          <article className="card stat-card">
            <div>
              <h3>Total Subjects</h3>
              <div className="stat-number" aria-label={`${subjects.length} subjects`}>{subjects.length}</div>
            </div>
          </article>
        </section>

        <section aria-labelledby="actions-section">
          <h2 id="actions-section" className="sr-only">Actions</h2>
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => setShowModal(true)}
              className="btn btn-primary"
              aria-describedby="add-grade-button-help"
            >
              + Add Grade
            </button>
            <div id="add-grade-button-help" className="sr-only">Open modal to add a new grade for a student</div>
          </div>
        </section>

        <section className="table-container" aria-labelledby="students-table-title">
          <h2 id="students-table-title" style={{ marginBottom: '20px', color: 'var(--primary)' }}>Students</h2>
          <table role="table" aria-label="Students table">
            <thead>
              <tr role="row">
                <th role="columnheader" scope="col">Roll No</th>
                <th role="columnheader" scope="col">Name</th>
                <th role="columnheader" scope="col">Class</th>
                <th role="columnheader" scope="col">Email</th>
                <th role="columnheader" scope="col">Phone</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} role="row">
                  <td role="cell">{student.roll_no}</td>
                  <td role="cell">{student.name}</td>
                  <td role="cell">{student.class}</td>
                  <td role="cell">{student.email}</td>
                  <td role="cell">{student.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Grade Entry Modal */}
        {showModal && (
          <div
            className="modal-overlay"
            onClick={() => setShowModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <header className="modal-header">
                <h3 id="modal-title">Enter Grade</h3>
                <button
                  className="close-btn"
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                >
                  ×
                </button>
              </header>
              <p id="modal-description" className="sr-only">Fill out the form to add a grade for a student</p>
              <form onSubmit={handleSubmit} noValidate>
                <fieldset>
                  <legend className="sr-only">Grade Information</legend>
                  <div className="form-group">
                    <label htmlFor="student-select">Student</label>
                    <select
                      id="student-select"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      required
                      aria-describedby="student-select-help"
                    >
                      <option value="">Select Student</option>
                      {students.map((student) => (
                        <option key={student.id} value={student.id}>
                          {student.roll_no} - {student.name}
                        </option>
                      ))}
                    </select>
                    <small id="student-select-help" className="sr-only">Select the student to assign the grade to</small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject-select">Subject</label>
                    <select
                      id="subject-select"
                      name="subjectId"
                      value={formData.subjectId}
                      onChange={handleChange}
                      required
                      aria-describedby="subject-select-help"
                    >
                      <option value="">Select Subject</option>
                      {subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.code} - {subject.name}
                        </option>
                      ))}
                    </select>
                    <small id="subject-select-help" className="sr-only">Select the subject for the grade</small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="marks-input">Marks (0-100)</label>
                    <input
                      id="marks-input"
                      type="number"
                      name="marks"
                      value={formData.marks}
                      onChange={handleChange}
                      min="0"
                      max="100"
                      step="0.01"
                      required
                      aria-describedby="marks-input-help"
                    />
                    <small id="marks-input-help" className="sr-only">Enter marks between 0 and 100</small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="remarks-input">Remarks</label>
                    <input
                      id="remarks-input"
                      type="text"
                      name="remarks"
                      value={formData.remarks}
                      onChange={handleChange}
                      placeholder="Optional remarks"
                      aria-describedby="remarks-input-help"
                    />
                    <small id="remarks-input-help" className="sr-only">Add optional remarks about the grade</small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="semester-input">Semester</label>
                    <input
                      id="semester-input"
                      type="number"
                      name="semester"
                      value={formData.semester}
                      onChange={handleChange}
                      min="1"
                      required
                      aria-describedby="semester-input-help"
                    />
                    <small id="semester-input-help" className="sr-only">Enter the semester number</small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="academic-year-input">Academic Year</label>
                    <input
                      id="academic-year-input"
                      type="text"
                      name="academicYear"
                      value={formData.academicYear}
                      onChange={handleChange}
                      placeholder="e.g., 2024-25"
                      required
                      aria-describedby="academic-year-input-help"
                    />
                    <small id="academic-year-input-help" className="sr-only">Enter the academic year in YYYY-YY format</small>
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="btn btn-primary"
                  aria-describedby="save-grade-button-help"
                >
                  Save Grade
                </button>
                <div id="save-grade-button-help" className="sr-only">Click to save the grade entry</div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TeacherDashboard;
