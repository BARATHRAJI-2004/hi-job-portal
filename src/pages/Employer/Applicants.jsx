import { useState } from 'react';
import { applicants } from '../../data/mockData';

export default function Applicants() {
  const [selectedJob, setSelectedJob] = useState('All');
  const [applicantList, setApplicantList] = useState(applicants);

  const jobTitles = ['All', ...new Set(applicants.map(a => a.appliedFor))];

  const filtered = selectedJob === 'All'
    ? applicantList
    : applicantList.filter(a => a.appliedFor === selectedJob);

  const getStatusBadge = (status) => {
    const map = {
      'Applied': 'badge-info',
      'Under Review': 'badge-warning',
      'Shortlisted': 'badge-success',
      'Rejected': 'badge-danger',
    };
    return map[status] || 'badge-primary';
  };

  const updateStatus = (id, newStatus) => {
    setApplicantList(applicantList.map(a =>
      a.id === id ? { ...a, status: newStatus } : a
    ));
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Applicants</h1>
        <p>Review and manage candidate applications</p>
      </div>

      {/* Filter */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>Filter by job:</span>
          <select
            className="form-select"
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            style={{ width: '280px' }}
          >
            {jobTitles.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginLeft: 'auto' }}>
            {filtered.length} applicants
          </span>
        </div>
      </div>

      {/* Applicant Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
        {filtered.map((applicant) => (
          <div key={applicant.id} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div style={{
                width: '50px', height: '50px', borderRadius: '50%',
                background: 'var(--accent-gradient)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', fontWeight: 700, flexShrink: 0,
              }}>
                {applicant.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '16px', fontWeight: 700 }}>{applicant.name}</h4>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{applicant.email}</p>
              </div>
              <span className={`badge ${getStatusBadge(applicant.status)}`}>{applicant.status}</span>
            </div>

            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '12px' }}>
              <div style={{ marginBottom: '4px' }}>📋 Applied for: <strong>{applicant.appliedFor}</strong></div>
              <div style={{ marginBottom: '4px' }}>💼 Experience: {applicant.experience}</div>
              <div>📅 Applied: {new Date(applicant.appliedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
            </div>

            <div className="skill-tags" style={{ marginBottom: '16px' }}>
              {applicant.skills.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm">📄 Download CV</button>
              {applicant.status !== 'Shortlisted' && (
                <button className="btn btn-success btn-sm" onClick={() => updateStatus(applicant.id, 'Shortlisted')}>
                  ✅ Shortlist
                </button>
              )}
              {applicant.status !== 'Rejected' && (
                <button className="btn btn-danger btn-sm" onClick={() => updateStatus(applicant.id, 'Rejected')}>
                  ✕ Reject
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
