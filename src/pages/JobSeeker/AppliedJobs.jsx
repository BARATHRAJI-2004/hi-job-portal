import { appliedJobs } from '../../data/mockData';

export default function AppliedJobs() {
  const getStatusBadge = (status) => {
    const map = {
      'Applied': 'badge-info',
      'Under Review': 'badge-warning',
      'Shortlisted': 'badge-success',
      'Rejected': 'badge-danger',
    };
    return map[status] || 'badge-primary';
  };

  const getStatusSteps = (status) => {
    const steps = ['Applied', 'Under Review', 'Shortlisted', 'Hired'];
    const currentIndex = steps.indexOf(status);
    if (status === 'Rejected') return { steps, currentIndex: -1, rejected: true };
    return { steps, currentIndex, rejected: false };
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Applied Jobs</h1>
        <p>Track your job applications</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{appliedJobs.length}</div>
          <div className="stat-label">Total Applications</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔄</div>
          <div className="stat-value">{appliedJobs.filter(j => j.status === 'Under Review').length}</div>
          <div className="stat-label">Under Review</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{appliedJobs.filter(j => j.status === 'Shortlisted').length}</div>
          <div className="stat-label">Shortlisted</div>
        </div>
      </div>

      {/* Applied Jobs List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {appliedJobs.map((job) => {
          const { steps, currentIndex, rejected } = getStatusSteps(job.status);
          return (
            <div key={job.id} className="job-card">
              <div className="job-card-header">
                <div className="job-card-company">
                  <div className="job-card-company-logo">{job.company.charAt(0)}</div>
                  <div>
                    <h3>{job.jobTitle}</h3>
                    <div className="company-name">{job.company}</div>
                  </div>
                </div>
                <span className={`badge ${getStatusBadge(job.status)}`}>
                  {job.status}
                </span>
              </div>

              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: '8px 0' }}>
                Applied on {new Date(job.appliedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </div>

              {/* Progress Timeline */}
              <div className="status-timeline">
                {steps.map((step, i) => (
                  <div key={step} className="status-step">
                    <div
                      className={`status-dot ${
                        rejected ? '' :
                        i < currentIndex ? 'completed' :
                        i === currentIndex ? 'current' : ''
                      }`}
                      title={step}
                    />
                    {i < steps.length - 1 && (
                      <div className={`status-line ${!rejected && i < currentIndex ? 'completed' : ''}`} />
                    )}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '32px', marginTop: '8px' }}>
                {steps.map((step, i) => (
                  <span key={step} style={{
                    fontSize: '11px',
                    color: !rejected && i <= currentIndex ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.3)',
                    fontWeight: i === currentIndex ? 600 : 400,
                  }}>
                    {step}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
