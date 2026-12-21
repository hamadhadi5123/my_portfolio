import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-left">
          <span className="footer-brand">HAMAD ASGHAR</span>
          <span className="footer-degree">Aspiring Software Engineer &bull; BS Computer Science, Riphah International University (Class of 2027)</span>
        </div>

        <div className="footer-center">
          <p className="footer-copy">
            &copy; <span id="current-year">{currentYear}</span> Muhammad Hamad Asghar. Designed and built in Lahore.
          </p>
        </div>

        <nav className="footer-socials" aria-label="Social profiles">
          <a href="https://www.linkedin.com/in/muhammad-hamad-asghar/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/hamadhadi5123" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:muhammadhamadasghar@gmail.com">Email</a>
        </nav>

        <div className="footer-right">
          <span className="footer-ci-badge">
            <span className="footer-ci-dot"></span> Deployed via GitHub Pages
          </span>
        </div>
      </div>
    </footer>
  );
}
