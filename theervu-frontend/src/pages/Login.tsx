import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { Role } from '../types';
import './Login.css';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('Student');
  const navigate = useNavigate();
  const { login } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login - generate a name based on email
    const name = email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || 'User';
    
    // Call login to update context and localStorage
    login(email, password, role, name);

    // Determine dashboard path based on selected role
    let dashboardPath = '/login';
    switch (role) {
      case 'Student':
        dashboardPath = '/student/dashboard';
        break;
      case 'Support Staff':
        dashboardPath = '/staff/tickets';
        break;
      case 'Admin':
        dashboardPath = '/admin/dashboard';
        break;
    }

    // Navigate directly to dashboard after small delay to ensure state updates
    setTimeout(() => {
      console.log('Navigating to:', dashboardPath, 'with role:', role);
      navigate(dashboardPath, { replace: true });
    }, 100);
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="login-shape login-shape-1"></div>
        <div className="login-shape login-shape-2"></div>
        <div className="login-shape login-shape-3"></div>
        <div className="login-shape login-shape-4"></div>
        <div className="login-shape login-shape-5"></div>
      </div>
      <div className="login-card">
        <h1 className="login-title">THEERVU</h1>
        <p className="login-subtitle">Student Grievance & Ticket Management System</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="login-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <div className="login-field">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              required
            >
              <option value="Student">Student</option>
              <option value="Support Staff">Support Staff</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
