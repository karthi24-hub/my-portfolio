import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Technologies from './pages/Technologies';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'technologies', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 300;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="noise" style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Dynamic Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: -1, background: 'var(--bg-primary)'
      }} />

      <Navbar
        activeSection={activeSection}
        onSectionClick={scrollToSection}
        darkMode={false}
        onToggleDarkMode={() => { }}
      />

      <main>
        <Home />
        <div id="story">
          <Experience />
        </div>
        <Projects />
        <Technologies />
        <Contact />
      </main>

      <Footer />

      <style>{`
        /* Smooth transitions for sections */
        section {
          transition: opacity 0.6s ease;
        }
      `}</style>
    </div>
  );
}

export default App;