import { useState } from 'react';
import { jobs } from '../../data/mockData';

export default function MyJobs() {
  const [jobList, setJobList] = useState(jobs.map(j => ({ ...j })));

  const toggleStatus = (id) => {
    setJobList(jobList.map(j =>
      j.id === id ? { ...j, status: j.status === 'active' ? 'closed' : 'active' } : j
    ));
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>My Job Postings</h1>
        <p>Manage your active and closed job listings</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{jobList.length}</div>
          <div className="stat-label">Total Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🟢</div>
          <div className="stat-value">{jobList.filter(j => j.status === 'active').length}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔴</div>
          <div className="stat-value">{jobList.filter(j => j.status === 'closed').length}</div>
          <div className="stat-label">Closed</div>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Category</th>
              <th>Location</th>
              <th>Applicants</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobList.map((job) => (
              <tr key={job.id}>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{job.title}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                    Posted {job.posted}
                  </div>
                </td>
                <td><span className="badge badge-info">{job.category}</span></td>
                <td>{job.location}</td>
                <td>
                  <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{job.applicants}</span>
                </td>
                <td>
                  <span className={`badge ${job.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                    {job.status === 'active' ? '● Active' : '● Closed'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className={`btn btn-sm ${job.status === 'active' ? 'btn-danger' : 'btn-success'}`}
                      onClick={() => toggleStatus(job.id)}
                    >
                      {job.status === 'active' ? 'Close' : 'Reopen'}
                    </button>
                    <button className="btn btn-secondary btn-sm">Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
