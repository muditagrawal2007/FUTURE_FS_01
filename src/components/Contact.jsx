import { useState, useEffect } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('contact');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Create mailto link with form data
    const mailtoLink = `mailto:muditagrawal9415369961@gmail.com?subject=Contact from ${formData.name}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Also log for verification
    console.log('Email sent:', formData);
    setSubmitted(true);
    setLoading(false);
    
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className={`contact ${isVisible ? 'visible' : ''}`}>
      <h2 className="section-title">Get In Touch</h2>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-item">
            <span className="icon">📧</span>
            <div>
              <h4>Email</h4>
              <a href="mailto:muditagrawal9415369961@gmail.com" className="contact-link">
                muditagrawal9415369961@gmail.com
              </a>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">📱</span>
            <div>
              <h4>Phone</h4>
              <a href="tel:+916394493626" className="contact-link">
                +91 6394493626
              </a>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">📍</span>
            <div>
              <h4>Location</h4>
              <p>India</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">💼</span>
            <div>
              <h4>Availability</h4>
              <p>Open for collaborations</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://github.com/muditagrawal2007" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub">🔗</a>
            <a href="https://www.linkedin.com/in/mudit-agrawal-16929337a/" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">�</a>
            <a href="mailto:muditagrawal9415369961@gmail.com" className="social-icon" title="Email">✉️</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your message here..."
              rows="5"
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
            {loading ? '⏳ Sending...' : submitted ? '✓ Sent Successfully!' : 'Send Message'}
          </button>

          {submitted && <p className="success-message">✓ Your message has been sent! Check your email client.</p>}
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </section>
  );
}
