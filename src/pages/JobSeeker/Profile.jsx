import { useState } from 'react';

export default function SeekerProfile() {
  const [profile, setProfile] = useState({
    name: 'Rahul Sharma',
    email: 'rahul@email.com',
    phone: '+91 9876543210',
    location: 'Bangalore, India',
    experience: '5 years',
    bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications.',
  });

  const skills = ['React', 'JavaScript', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker', 'Git'];
  const [cvUploaded, setCvUploaded] = useState(false);

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your personal information and CV</p>
      </div>

      {/* Profile Header */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="profile-header">
          <div className="profile-avatar">RS</div>
          <div className="profile-info">
            <h2>{profile.name}</h2>
            <p>{profile.bio}</p>
            <div className="skill-tags" style={{ marginTop: '12px' }}>
              {skills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 700 }}>Personal Information</h3>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input type="tel" className="form-input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Location</label>
            <input type="text" className="form-input" value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Experience</label>
            <input type="text" className="form-input" value={profile.experience} onChange={(e) => setProfile({ ...profile, experience: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea className="form-input" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
          </div>

          <button className="btn btn-primary">Save Changes</button>
        </div>

        <div>
          {/* CV Upload */}
          <div className="card" style={{ marginBottom: '20px' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 700 }}>Upload CV</h3>
            <div className="cv-upload" onClick={() => setCvUploaded(true)}>
              <div className="upload-icon">{cvUploaded ? '✅' : '📄'}</div>
              <h4>{cvUploaded ? 'CV Uploaded Successfully!' : 'Drop your CV here'}</h4>
              <p>{cvUploaded ? 'rahul_resume.pdf (245 KB)' : 'PDF format, max 5MB'}</p>
            </div>
          </div>

          {/* Skills */}
          <div className="card">
            <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: 700 }}>Skills</h3>
            <div className="skill-tags">
              {skills.map((skill) => (
                <span key={skill} className="skill-tag" style={{ cursor: 'pointer' }}>
                  {skill} ✕
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              <input type="text" className="form-input" placeholder="Add a skill..." style={{ flex: 1 }} />
              <button className="btn btn-primary btn-sm">Add</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
