import React from 'react';
import { Mail, Send, Linkedin, Github, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-pad" style={{ background: 'var(--text-primary)', color: 'white', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Orbs (Dark Mode variant) */}
      <div style={{
        position: 'absolute', top: '-20%', right: '-10%', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(201,169,110,0.15) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)'
      }}></div>

      <div className="container-lg" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>

          {/* Left: Content */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ width: '40px', height: '1px', background: 'var(--accent-gold)' }}></span>
              <span className="text-caption" style={{ color: 'var(--accent-gold)' }}>Get in Touch</span>
            </div>
            <h2 className="text-display" style={{ color: 'white', marginBottom: '2.5rem' }}>
              Let's build the <span style={{ fontStyle: 'italic', color: 'var(--accent-gold)' }} className="font-serif">intelligent</span> future.
            </h2>
            <p className="text-body" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '400px' }}>
              Available for high-stakes AI engineering projects, architectural consulting, or technical collaborations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href="mailto:karthikeyan@gmail.com" style={{
                display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'white',
                background: 'rgba(255,255,255,0.05)', padding: '1.25rem', borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.1)', transition: 'all 300ms ease'
              }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <div style={{ width: '40px', height: '40px', background: 'var(--accent-gold)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email Me</span>
                  <span style={{ fontWeight: 500 }}>karthikeyan@gmail.com</span>
                </div>
              </a>

              <div style={{ display: 'flex', gap: '1rem' }}>
                {[
                  { Icon: Linkedin, href: 'https://www.linkedin.com/in/karthikeyan-aiml/' },
                  { Icon: Github, href: 'https://github.com/karthi24-hub' },
                  { Icon: Globe, href: '#' }
                ].map((social, idx) => (
                  <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" style={{
                    width: '52px', height: '52px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                    border: '1px solid rgba(255,255,255,0.1)', transition: 'all 300ms ease'
                  }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-gold)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}>
                    <social.Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Premium Form */}
          <div style={{ background: 'white', padding: '3rem', borderRadius: '32px', color: 'var(--text-primary)', boxShadow: '0 40px 100px rgba(0,0,0,0.5)' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '2rem' }}>Send a Message</h3>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem', display: 'block', opacity: 0.6 }}>Full Name</label>
                <input type="text" placeholder="John Doe" style={{
                  width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-soft)', outline: 'none'
                }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem', display: 'block', opacity: 0.6 }}>Email Address</label>
                <input type="email" placeholder="john@example.com" style={{
                  width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-soft)', outline: 'none'
                }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem', display: 'block', opacity: 0.6 }}>Message</label>
                <textarea rows={4} placeholder="How can I help you?" style={{
                  width: '100%', padding: '1rem', borderRadius: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-soft)', outline: 'none', resize: 'none'
                }}></textarea>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1.1rem' }}>
                Dispatch Message <Send size={16} />
              </button>
            </form>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Contact;
