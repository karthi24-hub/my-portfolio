import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onSectionClick: (section: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onSectionClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Story' },
    { id: 'projects', label: 'Work' },
    { id: 'technologies', label: 'Stack' },
    { id: 'experience', label: 'Vision' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleClick = (id: string) => {
    onSectionClick(id);
    setIsOpen(false);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: scrolled ? '0.75rem' : '1.25rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999,
        transition: 'all 400ms cubic-bezier(0.25,1,0.5,1)',
        width: scrolled ? 'calc(100% - 4rem)' : 'calc(100% - 6rem)',
        maxWidth: '900px',
      }}
    >
      <div
        style={{
          background: scrolled ? 'rgba(250,250,248,0.92)' : 'rgba(250,250,248,0.70)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          border: '1px solid rgba(0,0,0,0.09)',
          borderRadius: '16px',
          boxShadow: scrolled
            ? '0 8px 32px rgba(0,0,0,0.10), 0 1px 0 rgba(255,255,255,0.9) inset'
            : '0 2px 12px rgba(0,0,0,0.06)',
          padding: '0 1.5rem',
          transition: 'all 400ms cubic-bezier(0.25,1,0.5,1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '52px' }}>
          {/* Logo */}
          <button
            onClick={() => handleClick('home')}
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: '1.2rem',
              color: '#111110',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '-0.02em',
            }}
          >
            Karthikeyan
          </button>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }} className="hidden-mobile">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                style={{
                  padding: '0.35rem 0.8rem',
                  borderRadius: '8px',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  background: activeSection === item.id ? 'rgba(0,0,0,0.07)' : 'transparent',
                  color: activeSection === item.id ? '#111110' : '#78716C',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                  letterSpacing: '-0.01em',
                }}
                onMouseEnter={e => {
                  if (activeSection !== item.id) (e.target as HTMLElement).style.color = '#111110';
                }}
                onMouseLeave={e => {
                  if (activeSection !== item.id) (e.target as HTMLElement).style.color = '#78716C';
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); handleClick('contact'); }}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                background: '#111110',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'all 200ms ease',
                letterSpacing: '-0.01em',
              }}
            >
              Hire Me
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                display: 'none',
                padding: '0.35rem',
                borderRadius: '8px',
                background: 'rgba(0,0,0,0.06)',
                border: 'none',
                cursor: 'pointer',
                color: '#44403C',
              }}
              className="show-mobile"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div style={{ padding: '0.5rem 0 1rem', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.6rem 0.75rem',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  background: activeSection === item.id ? 'rgba(0,0,0,0.06)' : 'transparent',
                  color: activeSection === item.id ? '#111110' : '#78716C',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '0.15rem',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;