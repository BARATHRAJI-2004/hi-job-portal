import { useAuth } from '../../context/AuthContext';
import SponsorBanner from '../../components/Sponsors/SponsorBanner';

export default function SeekerDashboard() {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
        <p>Here's what's happening with your job search</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">4</div>
          <div className="stat-label">Applied Jobs</div>
          <div className="stat-change positive">↑ 2 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-value">12</div>
          <div className="stat-label">Saved Jobs</div>
          <div className="stat-change positive">↑ 5 new matches</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👁️</div>
          <div className="stat-value">87</div>
          <div className="stat-label">Profile Views</div>
          <div className="stat-change positive">↑ 23% vs last week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📩</div>
          <div className="stat-value">3</div>
          <div className="stat-label">Interview Invites</div>
          <div className="stat-change positive">↑ 1 new</div>
        </div>
      </div>

      {/* Sponsor Banner */}
      <SponsorBanner />

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: '24px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 700 }}>Recent Activity</h3>
        {[
          { icon: '✅', text: 'Shortlisted for Backend Engineer at CloudNine Services', time: '2 hours ago' },
          { icon: '📋', text: 'Applied for Senior React Developer at TechCorp Solutions', time: '2 days ago' },
          { icon: '👁️', text: 'Your profile was viewed by GlobalHire Inc.', time: '3 days ago' },
          { icon: '📩', text: 'Interview invite from DataVault Analytics', time: '4 days ago' },
          { icon: '❌', text: 'Application for Cybersecurity Analyst was declined', time: '1 week ago' },
        ].map((activity, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0',
            borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.04)' : 'none',
          }}>
            <span style={{ fontSize: '20px' }}>{activity.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px' }}>{activity.text}</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{activity.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
