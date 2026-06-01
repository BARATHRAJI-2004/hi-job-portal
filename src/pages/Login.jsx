import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [selectedRole, setSelectedRole] = useState('seeker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    const success = login(email, password, selectedRole);
    if (success) {
      const routes = {
        seeker: '/seeker/dashboard',
        employer: '/employer/dashboard',
        admin: '/admin/dashboard',
      };
      navigate(routes[selectedRole]);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg"></div>
      <div className="auth-card animate-scale-in">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '48px' }}>💼</span>
        </div>
        <h1>Welcome Back</h1>
        <p className="auth-subtitle">Sign in to your HI Jobs account</p>

        <div className="role-tabs">
          {[
            { key: 'seeker', label: '👤 Job Seeker', email: 'rahul@email.com' },
            { key: 'employer', label: '🏢 Employer', email: 'hr@techcorp.com' },
            { key: 'admin', label: '🛡️ Admin', email: 'admin@hijob.com' },
          ].map((r) => (
            <button
              key={r.key}
              className={`role-tab ${selectedRole === r.key ? 'active' : ''}`}
              onClick={() => {
                setSelectedRole(r.key);
                setEmail(r.email);
                setPassword('password123'); // Default test password
                setError('');
              }}
            >
              {r.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div style={{
              padding: '10px 16px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              color: '#ef4444',
              fontSize: '14px',
              marginBottom: '16px',
            }}>
              {error}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: '#7c3aed' }} />
              Remember me
            </label>
            <a href="#" style={{ fontSize: '14px', color: '#7c3aed', fontWeight: 500 }}>Forgot Password?</a>
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full">
            Sign In as {selectedRole === 'seeker' ? 'Job Seeker' : selectedRole === 'employer' ? 'Employer' : 'Admin'}
          </button>

          <div style={{ marginTop: '16px', fontSize: '12px', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
            Test credentials have been pre-filled for your convenience based on the selected role.
          </div>
        </form>

        <div className="auth-divider">or</div>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
