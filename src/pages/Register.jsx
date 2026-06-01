import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [selectedRole, setSelectedRole] = useState('seeker');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', company: '' });
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => navigate('/login'), 2000);
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-bg"></div>
        <div className="auth-card animate-scale-in" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
          <h1>Account Created!</h1>
          <p className="auth-subtitle">Redirecting to login page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-bg"></div>
      <div className="auth-card animate-scale-in">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '48px' }}>🚀</span>
        </div>
        <h1>Create Account</h1>
        <p className="auth-subtitle">Join HI Jobs and start your journey</p>

        <div className="role-tabs">
          <button className={`role-tab ${selectedRole === 'seeker' ? 'active' : ''}`} onClick={() => setSelectedRole('seeker')}>
            👤 Job Seeker
          </button>
          <button className={`role-tab ${selectedRole === 'employer' ? 'active' : ''}`} onClick={() => setSelectedRole('employer')}>
            🏢 Employer
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" name="name" className="form-input" placeholder="Enter your full name" value={formData.name} onChange={handleChange} />
          </div>

          {selectedRole === 'employer' && (
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input type="text" name="company" className="form-input" placeholder="Enter company name" value={formData.company} onChange={handleChange} />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" name="password" className="form-input" placeholder="Password" value={formData.password} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input type="password" name="confirmPassword" className="form-input" placeholder="Confirm" value={formData.confirmPassword} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full">
            Create Account
          </button>
        </form>

        <div className="auth-divider">or</div>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
