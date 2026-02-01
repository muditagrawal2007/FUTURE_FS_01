import { useEffect, useState } from 'react';
import profileImg from '../components/1 (2) (1).JPG';
import './About.css';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={`about ${isVisible ? 'visible' : ''}`}>
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a passionate developer with expertise in building modern web applications. With a strong foundation in HTML, CSS, JavaScript, and React, I create intuitive and engaging user experiences.
          </p>
          <p>
            My journey in tech started with a curiosity about how things work. Today, I combine that curiosity with clean code practices and creative design to build solutions that matter.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sharing knowledge with the community.
          </p>

          <div className="about-stats">
            <div className="stat">
              <h3>50+</h3>
              <p>Projects</p>
            </div>
            <div className="stat">
              <h3>3+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="about-image">
          <div className="image-wrapper">
            <img src={profileImg} alt="Mudit Agrawal" className="profile-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
