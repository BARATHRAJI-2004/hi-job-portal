import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
  const { role } = useAuth();
  const location = useLocation();

  const getSections = () => {
    switch (role) {
      case 'seeker':
        return [
          {
            title: 'Menu',
            links: [
              { to: '/seeker/dashboard', icon: '📊', label: 'Dashboard' },
              { to: '/seeker/jobs', icon: '💼', label: 'Browse Jobs' },
              { to: '/seeker/applied', icon: '📋', label: 'Applied Jobs' },
              { to: '/seeker/profile', icon: '👤', label: 'My Profile' },
            ],
          },
          {
            title: 'Others',
            links: [
              { to: '/sponsors', icon: '⭐', label: 'Sponsors' },
            ],
          },
        ];
      case 'employer':
        return [
          {
            title: 'Menu',
            links: [
              { to: '/employer/dashboard', icon: '📊', label: 'Dashboard' },
              { to: '/employer/post-job', icon: '➕', label: 'Post Job' },
              { to: '/employer/my-jobs', icon: '📋', label: 'My Jobs' },
              { to: '/employer/applicants', icon: '👥', label: 'Applicants' },
            ],
          },
          {
            title: 'Others',
            links: [
              { to: '/sponsors', icon: '⭐', label: 'Sponsors' },
            ],
          },
        ];
      case 'admin':
        return [
          {
            title: 'Management',
            links: [
              { to: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
              { to: '/admin/users', icon: '👥', label: 'Manage Users' },
              { to: '/admin/jobs', icon: '💼', label: 'Manage Jobs' },
            ],
          },
          {
            title: 'Others',
            links: [
              { to: '/sponsors', icon: '⭐', label: 'Sponsors' },
            ],
          },
        ];
      default:
        return [];
    }
  };

  const sections = getSections();

  return (
    <aside className="sidebar">
      {sections.map((section) => (
        <div key={section.title} className="sidebar-section">
          <div className="sidebar-section-title">{section.title}</div>
          {section.links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`sidebar-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              <span className="sidebar-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      ))}
    </aside>
  );
}
