import { sponsors } from '../../data/mockData';

export default function SponsorMarquee() {
  // Duplicate items for seamless infinite scroll
  const items = [...sponsors, ...sponsors];

  return (
    <div className="sponsor-marquee">
      <div className="sponsor-marquee-track">
        {items.map((sponsor, index) => (
          <div key={`${sponsor.id}-${index}`} className="sponsor-marquee-item">
            <span className="sponsor-logo">{sponsor.logo}</span>
            <span className="sponsor-name">{sponsor.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
