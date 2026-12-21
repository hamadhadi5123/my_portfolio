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
          <span className="section-tag">01 — About</span>
          <h2 className="section-title">A little about me</h2>
          <div className="accent-bar"></div>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-card-badge">01</div>
            <h3 className="about-card-title">Where I am</h3>
            <p>
              I&rsquo;m <strong>Hamad</strong>, a 7th-semester BS Computer Science student at <strong>Riphah International University</strong> in Lahore (Class of 2027). I&rsquo;ve kept a 3.89 grade so far and made the Vice Chancellor&rsquo;s Honor List in Spring 2024 — the certificate is framed, the pressure is ongoing.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-badge">02</div>
            <h3 className="about-card-title">What I build with</h3>
            <p>
              Day to day that&rsquo;s <strong>Python, C++, Java, and JavaScript</strong>, with React on the web, Flutter &amp; Dart on mobile, and MySQL, MongoDB, SQLite, and Firebase behind the scenes. I like picking the boring, reliable tool and making it feel good.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-badge">03</div>
            <h3 className="about-card-title">What I&rsquo;m working on</h3>
            <p>
              Right now I&rsquo;m leading <strong>DataMind</strong>, my final year project — a desktop AI co-pilot that helps students learn data science without letting AI do all the thinking. Next step: a software engineering internship in Lahore, or remote.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
