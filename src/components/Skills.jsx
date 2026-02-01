import { useEffect, useState } from 'react';
import './Skills.css';

const skillsData = [
  { category: 'Frontend', skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'] },
  { category: 'Backend', skills: ['Python', 'Node.js', 'REST APIs', 'Database Design'] },
  { category: 'Tools & Platforms', skills: ['Git', 'VS Code', 'Figma', 'Firebase', 'GitHub'] },
  { category: 'Soft Skills', skills: ['Problem Solving', 'Communication', 'Teamwork', 'Leadership'] },
];

export default function Skills() {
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

    const section = document.getElementById('skills');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={`skills ${isVisible ? 'visible' : ''}`}>
      <h2 className="section-title">Skills & Expertise</h2>

      <div className="skills-container">
        {skillsData.map((category, idx) => (
          <div key={idx} className="skill-category" style={{ animationDelay: `${idx * 0.1}s` }}>
            <h3 className="category-title">{category.category}</h3>
            <div className="skills-list">
              {category.skills.map((skill, skillIdx) => (
                <div key={skillIdx} className="skill-badge" style={{ animationDelay: `${(idx + skillIdx) * 0.05}s` }}>
                  <span className="skill-dot"></span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
