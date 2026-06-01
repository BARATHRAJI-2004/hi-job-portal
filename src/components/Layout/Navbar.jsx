import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, role, logout, isAuthenticated } = useAuth();
  const location = useLocation();

  const getLinks = () => {
    if (!isAuthenticated) {
      return [
        { to: '/', label: 'Home' },
        { to: '/jobs', label: 'Browse Jobs' },
        { to: '/sponsors', label: 'Sponsors' },
      ];
    }
    switch (role) {
      case 'seeker':
        return [
          { to: '/seeker/dashboard', label: 'Dashboard' },
          { to: '/seeker/jobs', label: 'Browse Jobs' },
          { to: '/seeker/applied', label: 'Applied Jobs' },
          { to: '/seeker/profile', label: 'Profile' },
          { to: '/sponsors', label: 'Sponsors' },
        ];
      case 'employer':
        return [
          { to: '/employer/dashboard', label: 'Dashboard' },
          { to: '/employer/post-job', label: 'Post Job' },
          { to: '/employer/my-jobs', label: 'My Jobs' },
          { to: '/employer/applicants', label: 'Applicants' },
          { to: '/sponsors', label: 'Sponsors' },
        ];
      case 'admin':
        return [
          { to: '/admin/dashboard', label: 'Dashboard' },
          { to: '/admin/users', label: 'Users' },
          { to: '/admin/jobs', label: 'Jobs' },
          { to: '/sponsors', label: 'Sponsors' },
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">💼</div>
          <span className="logo-text">HI Jobs</span>
        </Link>

        <div className="navbar-links">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <div className="navbar-avatar" onClick={logout} title="Logout">
                {user?.avatar}
              </div>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          )}
          <div className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        {isAuthenticated && (
          <button className="btn btn-danger btn-sm" onClick={() => { logout(); setMobileOpen(false); }}>
            Logout
          </button>
        )}
      </div>
    </>
  );
}
