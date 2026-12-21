import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-card', {
        opacity: 0,
        y: 35,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Profile Overview</span>
          <h2 className="section-title">About Me</h2>
          <div className="accent-bar"></div>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-card-badge">01</div>
            <h3 className="about-card-title">Academic Journey</h3>
            <p>
              Hello! My name is <strong>Hamad</strong> — an aspiring software engineer in my 7th semester of BS Computer Science at <strong>Riphah International University</strong> (Class of 2027), based in Lahore, Pakistan, with a 3.89 grade and a Certificate of Merit for academic excellence.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-badge">02</div>
            <h3 className="about-card-title">Technical Domain</h3>
            <p>
              I work with <strong>Python, C++, Java, and JavaScript</strong>, plus React, Flutter &amp; Dart, Firebase, MySQL, MongoDB, and SQLite — building web, mobile, desktop, and AI-powered software.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-badge">03</div>
            <h3 className="about-card-title">Capstone &amp; Vision</h3>
            <p>
              I&rsquo;m the Lead Developer of <strong>DataMind</strong>, my final year project: a Python/PySide6 desktop AI co-pilot that helps students learn data science without becoming dependent on AI. I&rsquo;m open to software engineering internships and entry-level roles in Lahore or remote.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
