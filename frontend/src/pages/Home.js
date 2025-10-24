import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      <header className="hero-section">
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-logo">
              <h1>🎓 Student Grading System</h1>
            </div>
            <div className="nav-links">
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link nav-link-primary">Get Started</Link>
            </div>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-text">
            <h1>Streamline Academic Management</h1>
            <p>Comprehensive grading system for students, teachers, and administrators. Track performance, manage records, and enhance educational outcomes with our intuitive platform.</p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-large">Start Free Trial</Link>
              <Link to="/login" className="btn btn-secondary btn-large">Login to Account</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="preview-title">Student Dashboard</div>
              </div>
              <div className="preview-content">
                <div className="preview-stats">
                  <div className="stat-item">
                    <div className="stat-number">8.5</div>
                    <div className="stat-label">Average Grade</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">12</div>
                    <div className="stat-label">Subjects</div>
                  </div>
                </div>
                <div className="preview-chart">
                  <div className="chart-bar" style={{ height: '80%' }}></div>
                  <div className="chart-bar" style={{ height: '90%' }}></div>
                  <div className="chart-bar" style={{ height: '70%' }}></div>
                  <div className="chart-bar" style={{ height: '85%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content" id="main-content">
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2>Powerful Features for Every User</h2>
              <p>Designed to meet the needs of students, teachers, and administrators</p>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">👨‍🎓</div>
                <h3>For Students</h3>
                <ul>
                  <li>View grades and academic progress</li>
                  <li>Track performance across subjects</li>
                  <li>Access detailed grade reports</li>
                  <li>Monitor attendance and achievements</li>
                </ul>
              </div>

              <div className="feature-card">
                <div className="feature-icon">👨‍🏫</div>
                <h3>For Teachers</h3>
                <ul>
                  <li>Enter and manage student grades</li>
                  <li>Track class performance</li>
                  <li>Generate detailed reports</li>
                  <li>Communicate with students and parents</li>
                </ul>
              </div>

              <div className="feature-card">
                <div className="feature-icon">👔</div>
                <h3>For Administrators</h3>
                <ul>
                  <li>Oversee entire grading system</li>
                  <li>Manage users and permissions</li>
                  <li>Generate institutional reports</li>
                  <li>Configure system settings</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">10,000+</div>
                <div className="stat-label">Students Enrolled</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Teachers Active</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Institutions</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Uptime</div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Transform Your Academic Management?</h2>
              <p>Join thousands of institutions already using our grading system</p>
              <div className="cta-actions">
                <Link to="/register" className="btn btn-primary btn-large">Get Started Today</Link>
                <Link to="/login" className="btn btn-secondary btn-large">Sign In</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Student Grading System</h4>
              <p>Empowering education through technology</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Student Grading System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
