import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.profile-card',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.profile-reveal',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          delay: 0.25,
          ease: 'power3.out'
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero-section profile-hero" ref={heroRef}>
      <div className="container">
        <div className="profile-card">
          {/* LinkedIn cover banner */}
          <div className="profile-cover">
            <img
              src="./images/banner.svg"
              alt=""
              aria-hidden="true"
              className="profile-cover-img"
              width="1584"
              height="396"
            />
          </div>

          <div className="profile-body">
            <div className="profile-top profile-reveal">
              <img
                src="./images/profile.jpg"
                alt="Portrait of Muhammad Hamad Asghar"
                className="profile-avatar"
                width="128"
                height="128"
                onError={(e) => {
                  e.currentTarget.src = './images/avatar.svg';
                }}
              />
              <p className="open-badge">
                <span className="badge-pulse-dot" aria-hidden="true"></span>
                Open to internships
                <span className="open-badge-meta">Lahore &bull; Remote</span>
              </p>
            </div>

            <p className="hero-kicker profile-reveal">
              <span>ASPIRING SOFTWARE ENGINEER</span> / <span>AI &amp; WEB DEVELOPMENT</span>
            </p>

            <h1 className="hero-title profile-title profile-reveal">
              Muhammad Hamad Asghar
              <span className="profile-tagline">
                Building intelligent, <span className="hero-highlight">helpful software</span>
              </span>
            </h1>

            <p className="hero-subtitle profile-subtitle profile-reveal">
              Computer Science student at <strong>Riphah International University</strong> (7th semester, Class of 2027) and Lead Developer of <strong>DataMind</strong>, my AI final year project. I build with <strong>Python &bull; C++ &bull; Java &bull; JavaScript &bull; AI</strong> — and I&rsquo;m open to software engineering internships and entry-level opportunities in Lahore or remote.
            </p>

            <p className="hero-signature profile-reveal">— Hamad, Lahore</p>

            <div className="profile-cta-row profile-reveal">
              <div className="hero-actions">
                <a href="#projects" className="btn btn-pill-dark">
                  Explore projects
                </a>
                <a href="#contact" className="btn btn-pill-outline">
                  Get in touch
                </a>
              </div>

              <div className="hero-socials profile-socials" aria-label="Social profiles">
                <a href="https://www.linkedin.com/in/muhammad-hamad-asghar/" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
                <a href="https://github.com/hamadhadi5123" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
              </div>
            </div>

            <ul className="hero-stats profile-stats profile-reveal" aria-label="Highlights">
              <li><strong>3.89</strong><span>Grade</span></li>
              <li><strong>Class of 2027</strong><span>BS Computer Science</span></li>
              <li><strong>2</strong><span>Cisco certifications</span></li>
              <li><strong>Honor List</strong><span>Certificate of Merit</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
