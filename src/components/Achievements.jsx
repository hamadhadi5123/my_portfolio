import React from 'react';

const ACHIEVEMENTS = [
  {
    title: 'Certificate of Merit',
    issuer: 'Riphah International University',
    date: 'Spring 2024',
    detail: 'Awarded for academic excellence — GPA between 3.90 and 4.0 and placement on the Vice Chancellor\u2019s (Highest) Honor List for BS Computer Science.',
    icon: '\u2605'
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: 'May 2026',
    detail: 'Completed Cisco Networking Academy certification in networking fundamentals, offered through Riphah International University.',
    icon: '\u25CE'
  },
  {
    title: 'JavaScript Essentials 2',
    issuer: 'Cisco Networking Academy',
    date: 'May 2025',
    detail: 'Completed Cisco Networking Academy certification covering intermediate JavaScript concepts and object-oriented programming.',
    icon: '</>'
  },
  {
    title: '3.89 Grade — Class of 2027',
    issuer: 'Riphah International University',
    date: 'Oct 2023 \u2013 Jul 2027',
    detail: 'BS Computer Science student (7th semester) maintaining a 3.89 grade while building software, mobile, web, and AI projects.',
    icon: '\u2726'
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Recognition</span>
          <h2 className="section-title">Achievements &amp; Certifications</h2>
          <div className="accent-bar"></div>
          <p className="section-intro">
            Academic honors and industry certifications earned alongside project work.
          </p>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((a) => (
            <article key={a.title} className="achievement-card">
              <div className="achievement-icon" aria-hidden="true">{a.icon}</div>
              <div>
                <h3 className="achievement-title">{a.title}</h3>
                <p className="achievement-meta">{a.issuer} &bull; {a.date}</p>
                <p className="achievement-detail">{a.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
