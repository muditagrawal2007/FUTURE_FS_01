import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.style.setProperty('--bg-color', '#0a0e27');
      document.documentElement.style.setProperty('--text-color', '#e4e6eb');
    } else {
      document.documentElement.style.setProperty('--bg-color', '#f5f7fa');
      document.documentElement.style.setProperty('--text-color', '#0d47a1');
    }
  }, [isDark]);

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <Hero />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
