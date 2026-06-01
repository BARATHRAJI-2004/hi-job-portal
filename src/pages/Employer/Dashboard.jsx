import SponsorBanner from '../../components/Sponsors/SponsorBanner';

export default function EmployerDashboard() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Employer Dashboard 🏢</h1>
        <p>Manage your job postings and find the best talent</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">8</div>
          <div className="stat-label">Active Jobs</div>
          <div className="stat-change positive">↑ 2 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">156</div>
          <div className="stat-label">Total Applicants</div>
          <div className="stat-change positive">↑ 34 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📩</div>
          <div className="stat-value">28</div>
          <div className="stat-label">New Applications</div>
          <div className="stat-change positive">↑ 12 today</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">15</div>
          <div className="stat-label">Shortlisted</div>
          <div className="stat-change positive">↑ 5 this week</div>
        </div>
      </div>

      {/* Sponsor Banner */}
      <SponsorBanner />

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: '24px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 700 }}>Recent Activity</h3>
        {[
          { icon: '👤', text: 'Rahul Sharma applied for Senior React Developer', time: '1 hour ago' },
          { icon: '📋', text: 'New job "Flutter Developer" posted successfully', time: '3 hours ago' },
          { icon: '✅', text: 'Priya Patel shortlisted for Backend Engineer', time: '5 hours ago' },
          { icon: '👤', text: 'Amit Kumar applied for Flutter Developer', time: '1 day ago' },
          { icon: '📋', text: 'Job "UI/UX Designer" received 18 applications', time: '2 days ago' },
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
