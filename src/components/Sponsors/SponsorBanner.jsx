import { useState, useEffect } from 'react';
import { sponsorBanners } from '../../data/mockData';

export default function SponsorBanner() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sponsorBanners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sponsor-banner-carousel">
      {sponsorBanners.map((banner, index) => (
        <div
          key={banner.id}
          className={`sponsor-banner ${index === activeIndex ? 'active' : ''}`}
          style={{ background: banner.gradient }}
        >
          <div className="sponsor-banner-content">
            <div className="sponsor-banner-icon">{banner.icon}</div>
            <div className="subtitle">{banner.subtitle}</div>
            <h3>{banner.title}</h3>
            <p>{banner.description}</p>
          </div>
        </div>
      ))}
      <div className="sponsor-banner-dots">
        {sponsorBanners.map((_, index) => (
          <button
            key={index}
            className={`sponsor-banner-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
