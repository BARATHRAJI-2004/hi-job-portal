import { useState } from 'react';
import { jobs } from '../../data/mockData';

export default function JobList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [appliedIds, setAppliedIds] = useState([]);

  const categories = ['All', ...new Set(jobs.map((j) => j.category))];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleApply = (jobId) => {
    setAppliedIds([...appliedIds, jobId]);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Browse Jobs</h1>
        <p>Find the perfect opportunity for your career</p>
      </div>

      {/* Search & Filter */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-input"
            placeholder="🔍 Search jobs by title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: 1, minWidth: '200px' }}
          />
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ width: '200px' }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <div style={{ marginBottom: '16px', color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>
        Showing {filteredJobs.length} jobs
      </div>

      {/* Job Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
        {filteredJobs.map((job) => {
          const isApplied = appliedIds.includes(job.id);
          return (
            <div key={job.id} className="job-card">
              <div className="job-card-header">
                <div className="job-card-company">
                  <div className="job-card-company-logo">{job.company.charAt(0)}</div>
                  <div>
                    <h3>{job.title}</h3>
                    <div className="company-name">{job.company}</div>
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', margin: '12px 0', lineHeight: 1.5 }}>
                {job.description.substring(0, 120)}...
              </p>
              <div className="job-card-meta">
                <span>📍 {job.location}</span>
                <span>💰 {job.salary}</span>
                <span>🕐 {job.posted}</span>
              </div>
              <div className="job-card-tags">
                <span className="badge badge-primary">{job.type}</span>
                <span className="badge badge-info">{job.category}</span>
              </div>
              <div className="job-card-footer">
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
                  {job.applicants} applicants
                </span>
                {isApplied ? (
                  <span className="badge badge-success">✅ Applied</span>
                ) : (
                  <button className="btn btn-primary btn-sm" onClick={() => handleApply(job.id)}>
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredJobs.length === 0 && (
        <div className="card text-center" style={{ padding: '48px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
          <h3>No jobs found</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
