import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(formData);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Sign in to access your dashboard
        </p>

        <form onSubmit={handleSubmit} noValidate aria-describedby="login-description">
          <p id="login-description" className="sr-only">Enter your email and password to access your account</p>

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
            <small id="email-help" className="sr-only">Enter the email address associated with your account</small>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              aria-describedby="password-help"
              autoComplete="current-password"
            />
            <small id="password-help" className="sr-only">Enter your account password</small>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-link">
          New to our platform? <Link to="/register">Create an account</Link>
        </div>

        <div style={{ marginTop: '20px', padding: '15px', background: '#f0f9ff', borderRadius: '8px' }}>
          <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '8px' }}>
            <strong>Test Accounts:</strong>
          </p>
          <p style={{ fontSize: '0.85rem', color: '#666' }}>
            Admin: admin@school.com / admin123<br />
            Teacher: teacher1@school.com / admin123<br />
            Student: student1@school.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
