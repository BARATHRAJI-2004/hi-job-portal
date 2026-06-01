import { sponsors } from '../data/mockData';
import SponsorBanner from '../components/Sponsors/SponsorBanner';
import SponsorMarquee from '../components/Sponsors/SponsorMarquee';

export default function Sponsors() {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Our Sponsors ⭐</h1>
        <p>Proud partners powering the HI Jobs ecosystem</p>
      </div>

      {/* Rotating Banner */}
      <SponsorBanner />

      {/* Marquee */}
      <div style={{ margin: '0 -24px' }}>
        <SponsorMarquee />
      </div>

      {/* Sponsors Grid */}
      <div style={{ marginTop: '32px' }}>
        <div className="section-header">
          <h2>All Sponsors</h2>
          <p>Companies that trust and support our platform</p>
        </div>
        <div className="sponsors-grid">
          {sponsors.map((sponsor, i) => (
            <div key={sponsor.id} className={`sponsor-card animate-fade-in-up stagger-${Math.min(i + 1, 5)}`}>
              <div className="sponsor-card-logo">{sponsor.logo}</div>
              <h3>{sponsor.name}</h3>
              <div className="sponsor-tagline">{sponsor.tagline}</div>
              <span className="sponsor-category">{sponsor.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="card text-center" style={{ marginTop: '48px', padding: '48px 24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🤝</div>
        <h3 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>Become a Sponsor</h3>
        <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '500px', margin: '0 auto 24px', lineHeight: 1.6 }}>
          Partner with HI Jobs and reach thousands of talented professionals and top companies. Boost your brand visibility today.
        </p>
        <button className="btn btn-primary btn-lg">Contact Us →</button>
      </div>
    </div>
  );
}
