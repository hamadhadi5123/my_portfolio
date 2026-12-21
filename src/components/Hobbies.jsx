import React from 'react';

const HOBBIES = [
  { name: 'Coding', icon: '01', desc: 'Side projects and puzzles, usually late at night with chai nearby.' },
  { name: 'Cycling', icon: '02', desc: 'Early-morning rides around Lahore before the traffic wakes up.' },
  { name: 'Painting', icon: '03', desc: 'Sketching and painting — where the design sense in my apps comes from.' },
  { name: 'Badminton', icon: '04', desc: 'Fast rallies, faster excuses when I lose a point.' },
  { name: 'Cricket', icon: '05', desc: 'Weekend matches with friends. Still arguing about that one LBW.' }
];

export default function Hobbies() {
  return (
    <section id="hobbies" className="section hobbies-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">06 — Interests</span>
          <h2 className="section-title">Away from the keyboard</h2>
          <div className="accent-bar"></div>
          <p className="section-intro">
            Not everything is code. These keep me sane between semesters.
          </p>
        </div>

        <div className="hobbies-grid">
          {HOBBIES.map((h) => (
            <div key={h.name} className="hobby-card">
              <span className="hobby-emoji">{h.icon}</span>
              <h3 className="hobby-name">{h.name}</h3>
              <p className="hobby-summary">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
