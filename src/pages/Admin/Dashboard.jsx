import SponsorBanner from '../../components/Sponsors/SponsorBanner';

export default function AdminDashboard() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Admin Dashboard 🛡️</h1>
        <p>Platform overview and management controls</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">8,432</div>
          <div className="stat-label">Total Users</div>
          <div className="stat-change positive">↑ 234 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-value">1,247</div>
          <div className="stat-label">Total Jobs</div>
          <div className="stat-change positive">↑ 89 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">15,890</div>
          <div className="stat-label">Applications</div>
          <div className="stat-change positive">↑ 1,204 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏢</div>
          <div className="stat-value">523</div>
          <div className="stat-label">Companies</div>
          <div className="stat-change positive">↑ 42 this month</div>
        </div>
      </div>

      <SponsorBanner />

      {/* Platform Stats Grid */}
      <div className="grid-2" style={{ marginTop: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 700 }}>User Distribution</h3>
          {[
            { label: 'Job Seekers', value: 6842, percent: 81, color: '#7c3aed' },
            { label: 'Employers', value: 1523, percent: 18, color: '#3b82f6' },
            { label: 'Admins', value: 67, percent: 1, color: '#10b981' },
          ].map((item) => (
            <div key={item.label} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '14px' }}>{item.label}</span>
                <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
                  {item.value.toLocaleString()} ({item.percent}%)
                </span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  width: `${item.percent}%`,
                  height: '100%',
                  background: item.color,
                  borderRadius: '4px',
                  transition: 'width 1s ease',
                }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 700 }}>Recent Activity</h3>
          {[
            { icon: '🚫', text: 'User sneha@email.com was blocked', time: '1 hour ago', type: 'warning' },
            { icon: '👤', text: 'New employer registration: MediCare Plus', time: '3 hours ago', type: 'info' },
            { icon: '💼', text: '15 new jobs posted today', time: '5 hours ago', type: 'success' },
            { icon: '⚠️', text: 'Reported job listing flagged for review', time: '1 day ago', type: 'warning' },
            { icon: '📊', text: 'Monthly analytics report generated', time: '2 days ago', type: 'info' },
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
    </div>
  );
}
