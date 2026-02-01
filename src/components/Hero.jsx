import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="word">Hi,</span>
            <span className="word">I'm</span>
            <span className="highlight">Mudit Agrawal</span>
          </h1>
          <p className="hero-subtitle">
            Full Stack Developer | Creative Problem Solver | Tech Enthusiast
          </p>
          <p className="hero-description">
            I build beautiful, responsive web applications with React, Python, and modern JavaScript.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">
              <a href="#projects">View My Work</a>
            </button>
            <button className="btn btn-secondary">
              <a href="#contact">Get In Touch</a>
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <span>React</span>
          </div>
          <div className="floating-card card-2">
            <span>JavaScript</span>
          </div>
          <div className="floating-card card-3">
            <span>Python</span>
          </div>
          <div className="blob"></div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
}
