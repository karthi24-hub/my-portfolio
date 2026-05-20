import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--bg-secondary)', padding: '5rem 0 3rem' }}>
      <div className="container-xl">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '3rem', marginBottom: '4rem' }}>

          <div style={{ maxWidth: '300px' }}>
            <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Karthikeyan</h3>
            <p className="text-body" style={{ fontSize: '0.9rem' }}>
              Architecting intelligent systems through elegant code and research-driven engineering.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '5rem', flexWrap: 'wrap' }}>
            <div>
              <h4 className="text-caption" style={{ marginBottom: '1.5rem' }}>Navigation</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li><a href="#home" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Home</a></li>
                <li><a href="#projects" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Work</a></li>
                <li><a href="#technologies" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Stack</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-caption" style={{ marginBottom: '1.5rem' }}>Social</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li><a href="https://linkedin.com" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>LinkedIn</a></li>
                <li><a href="https://github.com" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="divider" style={{ marginBottom: '2rem' }}></div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>
            © {currentYear} Karthikeyan. All rights reserved. Built with precision.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>EST. 1994</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>LOCAL TIME: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;