import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Mudit Agrawal</h4>
          <p>Full Stack Developer & Creative Problem Solver</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Me</h4>
          <div className="social-links-footer">
            <a href="https://github.com/muditagrawal2007" target="_blank" rel="noopener noreferrer" title="GitHub">GitHub</a>
            <a href="https://www.linkedin.com/in/mudit-agrawal-16929337a/" target="_blank" rel="noopener noreferrer" title="LinkedIn">LinkedIn</a>
            <a href="mailto:muditagrawal9415369961@gmail.com" title="Email">Email</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Mudit Agrawal. All rights reserved.</p>
        <p>Built with React & ❤️</p>
      </div>
    </footer>
  );
}
