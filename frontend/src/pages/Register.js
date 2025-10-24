import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student',
    name: '',
    rollNo: '',
    phone: '',
    className: '',
    specialization: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(formData);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Join Our Platform</h2>
        <p style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Create your account to get started
        </p>

        <form onSubmit={handleSubmit} noValidate aria-describedby="register-description">
          <p id="register-description" className="sr-only">Fill out the form below to create your account</p>

          <fieldset>
            <legend className="sr-only">Account Information</legend>

            <div className="form-group">
              <label htmlFor="role">Account Type</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                aria-describedby="role-help"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
              <small id="role-help" className="sr-only">Select the type of account you want to create</small>
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                aria-describedby="name-help"
                autoComplete="name"
              />
              <small id="name-help" className="sr-only">Enter your complete full name</small>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                aria-describedby="email-help"
                autoComplete="email"
              />
              <small id="email-help" className="sr-only">Enter a valid email address for account creation</small>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password (min 6 characters)"
                required
                aria-describedby="password-help"
                autoComplete="new-password"
                minLength="6"
              />
              <small id="password-help" className="sr-only">Create a password with at least 6 characters</small>
            </div>
          </fieldset>

          {formData.role === 'student' && (
            <fieldset>
              <legend className="sr-only">Student Information</legend>
              <div className="form-group">
                <label htmlFor="rollNo">Roll Number</label>
                <input
                  id="rollNo"
                  type="text"
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleChange}
                  placeholder="Enter roll number"
                  required
                  aria-describedby="rollNo-help"
                />
                <small id="rollNo-help" className="sr-only">Enter your student roll number</small>
              </div>
              <div className="form-group">
                <label htmlFor="className">Class</label>
                <input
                  id="className"
                  type="text"
                  name="className"
                  value={formData.className}
                  onChange={handleChange}
                  placeholder="Enter class (e.g., CS-A)"
                  aria-describedby="className-help"
                />
                <small id="className-help" className="sr-only">Enter your class name or section</small>
              </div>
            </fieldset>
          )}

          {formData.role === 'teacher' && (
            <fieldset>
              <legend className="sr-only">Teacher Information</legend>
              <div className="form-group">
                <label htmlFor="specialization">Specialization</label>
                <input
                  id="specialization"
                  type="text"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  placeholder="Enter specialization"
                  aria-describedby="specialization-help"
                />
                <small id="specialization-help" className="sr-only">Enter your teaching specialization</small>
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="sr-only">Contact Information</legend>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                aria-describedby="phone-help"
                autoComplete="tel"
              />
              <small id="phone-help" className="sr-only">Enter your contact phone number</small>
            </div>
          </fieldset>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            aria-describedby="register-button-help"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
          <div id="register-button-help" className="sr-only">Click to create your account</div>
        </form>

        <div className="auth-link">
          Already have an account? <Link to="/login">Sign in here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
