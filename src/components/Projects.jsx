import { useEffect, useState } from 'react';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform built with React and Node.js with payment integration.',
    image: '🛒',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'https://github.com/muditagrawal2007',
    github: 'https://github.com/muditagrawal2007'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates and team features.',
    image: '✓',
    tech: ['React', 'Firebase', 'CSS3', 'JavaScript'],
    link: 'https://github.com/muditagrawal2007',
    github: 'https://github.com/muditagrawal2007'
  },
  {
    id: 3,
    title: 'AI Chat Assistant',
    description: 'Intelligent chatbot application using Python backend with NLP capabilities.',
    image: '🤖',
    tech: ['Python', 'Flask', 'React', 'TensorFlow'],
    link: 'https://github.com/muditagrawal2007',
    github: 'https://github.com/muditagrawal2007'
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description: 'Beautiful weather app with real-time data, forecasts, and interactive maps.',
    image: '🌤️',
    tech: ['React', 'API Integration', 'CSS3', 'D3.js'],
    link: 'https://github.com/muditagrawal2007',
    github: 'https://github.com/muditagrawal2007'
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'Modern, animated portfolio website showcasing skills and projects with smooth interactions.',
    image: '🎨',
    tech: ['React', 'Vite', 'CSS3', 'JavaScript'],
    link: 'https://github.com/muditagrawal2007',
    github: 'https://github.com/muditagrawal2007'
  },
  {
    id: 6,
    title: 'Fitness Tracker',
    description: 'Progressive web app for tracking workouts, nutrition, and health metrics.',
    image: '💪',
    tech: ['React', 'PWA', 'IndexedDB', 'Charts.js'],
    link: 'https://github.com/muditagrawal2007',
    github: 'https://github.com/muditagrawal2007'
  }
];

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('projects');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className={`projects ${isVisible ? 'visible' : ''}`}>
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {projectsData.map((project, idx) => (
          <div
            key={project.id}
            className={`project-card ${hoveredId === project.id ? 'hovered' : ''}`}
            style={{ animationDelay: `${idx * 0.1}s` }}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="project-image">
              <span className="emoji">{project.image}</span>
            </div>

            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="tech-stack">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View Project</a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link github">GitHub</a>
              </div>
            </div>

            <div className="project-overlay"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
