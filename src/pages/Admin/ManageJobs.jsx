import { useState } from 'react';
import { jobs as initialJobs } from '../../data/mockData';

export default function ManageJobs() {
  const [jobList, setJobList] = useState(initialJobs);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = jobList.filter(j =>
    j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const removeJob = (id) => {
    setJobList(jobList.filter(j => j.id !== id));
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Manage Jobs</h1>
        <p>View and manage all job listings on the platform</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-value">{jobList.length}</div>
          <div className="stat-label">Total Jobs</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🟢</div>
          <div className="stat-value">{jobList.filter(j => j.status === 'active').length}</div>
          <div className="stat-label">Active Listings</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{jobList.reduce((sum, j) => sum + j.applicants, 0)}</div>
          <div className="stat-label">Total Applicants</div>
        </div>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="🔍 Search jobs by title or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Jobs Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Category</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Applicants</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((job) => (
              <tr key={job.id}>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{job.title}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
                    Posted {job.posted}
                  </div>
                </td>
                <td>{job.company}</td>
                <td><span className="badge badge-info">{job.category}</span></td>
                <td style={{ fontSize: '13px' }}>{job.location}</td>
                <td style={{ fontSize: '13px' }}>{job.salary}</td>
                <td>
                  <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{job.applicants}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-secondary btn-sm">👁️ View</button>
                    <button className="btn btn-danger btn-sm" onClick={() => removeJob(job.id)}>
                      🗑️ Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="card text-center" style={{ padding: '48px', marginTop: '20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
          <h3>No jobs found</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>Try adjusting your search term</p>
        </div>
      )}
    </div>
  );
}
