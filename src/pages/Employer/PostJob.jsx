import { useState } from 'react';

export default function PostJob() {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    type: 'Full-time',
    location: '',
    salary: '',
    description: '',
    requirements: '',
  });
  const [posted, setPosted] = useState(false);
  const [preview, setPreview] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPosted(true);
    setTimeout(() => {
      setPosted(false);
      setFormData({ title: '', category: '', type: 'Full-time', location: '', salary: '', description: '', requirements: '' });
    }, 3000);
  };

  if (posted) {
    return (
      <div className="animate-scale-in" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: '72px', marginBottom: '16px' }}>🎉</div>
        <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Job Posted Successfully!</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>Your job listing is now live and visible to job seekers.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Post a New Job</h1>
        <p>Create a job listing to attract the best candidates</p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 700 }}>Job Details</h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input type="text" name="title" className="form-input" placeholder="e.g. Senior React Developer" value={formData.title} onChange={handleChange} />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Analytics">Analytics</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Job Type</label>
                <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input type="text" name="location" className="form-input" placeholder="e.g. Bangalore, India" value={formData.location} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Salary Range</label>
                <input type="text" name="salary" className="form-input" placeholder="e.g. ₹10,00,000 - ₹15,00,000" value={formData.salary} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Description *</label>
              <textarea name="description" className="form-input" placeholder="Describe the role, responsibilities, and what the candidate will work on..." value={formData.description} onChange={handleChange} style={{ minHeight: '150px' }} />
            </div>

            <div className="form-group">
              <label className="form-label">Requirements (one per line)</label>
              <textarea name="requirements" className="form-input" placeholder="e.g.&#10;5+ years React experience&#10;TypeScript proficiency&#10;REST API integration" value={formData.requirements} onChange={handleChange} />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setPreview(!preview)}>
                👁️ {preview ? 'Hide' : 'Show'} Preview
              </button>
              <button type="submit" className="btn btn-primary">
                🚀 Post Job
              </button>
            </div>
          </form>
        </div>

        {/* Preview */}
        <div>
          {preview && formData.title && (
            <div className="job-card animate-scale-in">
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '12px' }}>Preview</div>
              <div className="job-card-header">
                <div className="job-card-company">
                  <div className="job-card-company-logo">T</div>
                  <div>
                    <h3>{formData.title || 'Job Title'}</h3>
                    <div className="company-name">TechCorp Solutions</div>
                  </div>
                </div>
              </div>
              {formData.description && (
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', margin: '12px 0', lineHeight: 1.5 }}>
                  {formData.description.substring(0, 150)}...
                </p>
              )}
              <div className="job-card-meta">
                {formData.location && <span>📍 {formData.location}</span>}
                {formData.salary && <span>💰 {formData.salary}</span>}
                <span>🕐 Just now</span>
              </div>
              <div className="job-card-tags">
                <span className="badge badge-primary">{formData.type}</span>
                {formData.category && <span className="badge badge-info">{formData.category}</span>}
              </div>
              {formData.requirements && (
                <div style={{ marginTop: '16px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Requirements:</div>
                  {formData.requirements.split('\n').filter(Boolean).map((req, i) => (
                    <div key={i} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', display: 'flex', gap: '8px', marginBottom: '4px' }}>
                      <span>•</span> {req}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {!preview && (
            <div className="card" style={{ textAlign: 'center', padding: '48px 20px' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👁️</div>
              <h4>Job Preview</h4>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', marginTop: '8px' }}>
                Click "Show Preview" to see how your job posting will look
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
