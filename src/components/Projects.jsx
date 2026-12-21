import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const PROJECTS_DATA = [
  {
    id: 'datamind',
    title: 'DataMind — AI Co-Pilot for Educational Data Science',
    category: 'Final Year Project • Lead Developer',
    tagCategory: 'fyp',
    badge: 'FYP • Lead Developer',
    art: 'art-datamind',
    icon: 'AI',
    link: 'https://github.com/hamadhadi5123/MyFYP',
    description: 'I&rsquo;m leading this one. It&rsquo;s a desktop AI co-pilot (Python, PySide6, SQLite) that helps students learn data science without becoming dependent on AI, using a five-level \u201cfading\u201d support system that moves learners from full guidance to complete independence.',
    tags: ['Python', 'PySide6', 'SQLite', 'Artificial Intelligence'],
    highlight: true
  },
  {
    id: 'buddybills',
    title: 'Buddy Bills — Expense Splitting App',
    category: 'Mobile Application',
    tagCategory: 'mobile',
    badge: 'Mobile App',
    art: 'art-buddy',
    icon: 'BB',
    link: 'https://github.com/hamadhadi5123/Buddy-Bills-Flutter-App',
    description: 'Built because splitting a hostel dinner bill should not take twenty minutes. Flutter and Dart, Firebase sign-in (email, Google, phone OTP), Firestore, equal and unequal splits, and an algorithm that works out the fewest payments to settle up.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore'],
    highlight: false
  },
  {
    id: 'candycrush',
    title: 'Candy Crush Style Game',
    category: 'Game & Algorithms',
    tagCategory: 'games',
    badge: 'Game • PF & OOP',
    art: 'art-candy',
    icon: 'CC',
    link: 'https://github.com/hamadhadi5123/Candy-Crush-Game-in-C-',
    description: 'My Programming Fundamentals project, later rebuilt in JavaFX with MySQL. Match detection on a grid, cascading tiles, combo scoring, a timer, sound effects, and high scores that survive closing the game.',
    tags: ['C++', 'SFML', 'JavaFX', 'MySQL'],
    highlight: false
  },
  {
    id: 'hotelbooking',
    title: 'Hotel Room Booking System — Full-Stack Website',
    category: 'Web Application',
    tagCategory: 'systems',
    badge: 'Full-Stack Web',
    art: 'art-hotel',
    icon: 'HB',
    link: 'https://github.com/hamadhadi5123/Hotel-Room-Booking-System-Website',
    description: 'A complete booking site, front to back: guest and staff accounts, availability checks that stop double-bookings, reviews and ratings, an admin side, and payments by card, JazzCash, or EasyPaisa.',
    tags: ['JavaScript', 'Full-Stack', 'Authentication', 'Payments'],
    highlight: false
  },
  {
    id: 'cargame',
    title: 'Car Game using Unity',
    category: 'Game Development',
    tagCategory: 'games',
    badge: 'Game Development',
    art: 'art-car',
    icon: '3D',
    description: 'A 3D driving game in Unity. Wheel-collider physics, checkpoints, obstacles — and a lot of tuning until the car stopped flipping on every turn.',
    tags: ['Unity', 'C# Scripting', 'Game Physics', '3D Navigation'],
    highlight: false
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      gsap.fromTo(
        listRef.current.children,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
      );
    }
  }, [filter]);

  const filteredProjects = filter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.tagCategory === filter);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">03 — Projects</span>
          <h2 className="section-title">Things I&rsquo;ve built</h2>
          <div className="accent-bar"></div>
          <p className="section-intro">
            Everything below is on my GitHub. DataMind is the big one right now; the rest taught me mobile, web, and how games tick.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="filter-pill-bar" role="toolbar" aria-label="Filter projects">
          <button
            type="button"
            className={`pill-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Work ({PROJECTS_DATA.length})
          </button>
          <button
            type="button"
            className={`pill-tab ${filter === 'fyp' ? 'active' : ''}`}
            onClick={() => setFilter('fyp')}
          >
            Capstone FYP
          </button>
          <button
            type="button"
            className={`pill-tab ${filter === 'mobile' ? 'active' : ''}`}
            onClick={() => setFilter('mobile')}
          >
            Mobile Apps
          </button>
          <button
            type="button"
            className={`pill-tab ${filter === 'games' ? 'active' : ''}`}
            onClick={() => setFilter('games')}
          >
            Games &amp; Physics
          </button>
          <button
            type="button"
            className={`pill-tab ${filter === 'systems' ? 'active' : ''}`}
            onClick={() => setFilter('systems')}
          >
            Systems
          </button>
        </div>

        <div className="projects-grid" ref={listRef}>
          {filteredProjects.map((p) => (
            <article
              key={p.id}
              className={`project-card ${p.highlight ? 'is-highlighted' : ''}`}
            >
              <div className={`project-thumb ${p.art || ''}`} aria-hidden="true">
                <span className="project-thumb-icon">{p.icon || '◆'}</span>
                <span className="project-thumb-grid"></span>
              </div>
              <div className="project-card-header">
                <span className={`project-badge ${p.id === 'datamind' ? 'badge-fyp' : ''}`}>
                  {p.badge}
                </span>
                <span className="project-category-name">{p.category}</span>
              </div>

              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>

              <div className="project-tags">
                {p.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>

              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link">
                  View on GitHub <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
