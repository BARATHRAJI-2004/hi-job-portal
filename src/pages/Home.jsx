import { Link } from 'react-router-dom';
import { jobs, categories } from '../data/mockData';
import SponsorMarquee from '../components/Sponsors/SponsorMarquee';
import SponsorBanner from '../components/Sponsors/SponsorBanner';
import Navbar from '../components/Layout/Navbar';

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="animate-fade-in-up">
          Find Your <span className="gradient-text">Dream Job</span>
          <br />Today
        </h1>
        <p className="animate-fade-in-up stagger-2">
          Connect with top employers, discover amazing opportunities, and take the next step in your career journey with HI Jobs.
        </p>
        <div className="hero-actions animate-fade-in-up stagger-3">
          <Link to="/login" className="btn btn-primary btn-lg">
            🔍 Find Jobs
          </Link>
          <Link to="/register" className="btn btn-secondary btn-lg">
            🏢 Post a Job
          </Link>
        </div>

        <div className="hero-stats animate-fade-in-up stagger-4">
          <div className="hero-stat">
            <div className="value">10,000+</div>
            <div className="label">Active Jobs</div>
          </div>
          <div className="hero-stat">
            <div className="value">5,000+</div>
            <div className="label">Companies</div>
          </div>
          <div className="hero-stat">
            <div className="value">50,000+</div>
            <div className="label">Job Seekers</div>
          </div>
          <div className="hero-stat">
            <div className="value">98%</div>
            <div className="label">Satisfaction</div>
          </div>
        </div>
      </section>

      {/* Sponsor Banner */}
      <div style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <SponsorBanner />
      </div>

      {/* Categories */}
      <section className="categories-section" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-header">
          <h2>Browse by Category</h2>
          <p>Explore opportunities across industries</p>
        </div>
        <div className="categories-grid">
          {categories.map((cat, i) => (
            <div key={cat.name} className={`category-card animate-fade-in-up stagger-${Math.min(i + 1, 5)}`}>
              <div className="cat-icon">{cat.icon}</div>
              <h4>{cat.name}</h4>
              <div className="cat-count">{cat.count} jobs</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section style={{ padding: '48px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-header">
          <h2>Featured Jobs</h2>
          <p>Hand-picked opportunities from top companies</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
          {jobs.slice(0, 4).map((job) => (
            <div key={job.id} className="job-card">
              <div className="job-card-header">
                <div className="job-card-company">
                  <div className="job-card-company-logo">
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h3>{job.title}</h3>
                    <div className="company-name">{job.company}</div>
                  </div>
                </div>
              </div>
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
                <Link to="/login" className="btn btn-primary btn-sm">Apply Now</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-xl">
          <Link to="/login" className="btn btn-outline btn-lg">View All Jobs →</Link>
        </div>
      </section>

      {/* Sponsor Marquee */}
      <SponsorMarquee />

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 HI Jobs Portal. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
}
