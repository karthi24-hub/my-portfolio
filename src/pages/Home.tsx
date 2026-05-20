import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';

const ROLES = [
  'AI Engineer',
  'RAG Architect',
  'LangChain Builder',
  'GenAI Developer',
  'ML Systems Designer',
];

const Home: React.FC = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  // Advanced Entry Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-eyebrow", {
        y: 20, opacity: 0, duration: 0.8, ease: "power3.out"
      })
        .from(".hero-name", {
          y: 40, opacity: 0, duration: 1, ease: "power4.out"
        }, "-=0.6")
        .from(".hero-role", {
          opacity: 0, duration: 0.8
        }, "-=0.4")
        .from(".hero-tagline", {
          y: 20, opacity: 0, duration: 0.8, ease: "power3.out"
        }, "-=0.6")
        .from(".hero-ctas", {
          y: 20, opacity: 0, duration: 0.8, ease: "power3.out"
        }, "-=0.6")
        .from(".hero-socials", {
          opacity: 0, stagger: 0.1, duration: 0.8
        }, "-=0.4")
        .from(".hero-image", {
          scale: 0.8, opacity: 0, duration: 1, ease: "back.out(1.7)"
        }, "-=1");

    }, contentRef);

    return () => ctx.revert();
  }, []);

  // Typewriter
  useEffect(() => {
    const target = ROLES[roleIdx];
    let i = typing ? 0 : target.length;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (typing) {
        i++;
        setDisplayed(target.slice(0, i));
        if (i < target.length) timer = setTimeout(tick, 52);
        else timer = setTimeout(() => setTyping(false), 1800);
      } else {
        i--;
        setDisplayed(target.slice(0, i));
        if (i > 0) timer = setTimeout(tick, 28);
        else {
          setRoleIdx(r => (r + 1) % ROLES.length);
          setTyping(true);
        }
      }
    };
    timer = setTimeout(tick, typing ? 120 : 28);
    return () => clearTimeout(timer);
  }, [roleIdx, typing]);

  // Subtle parallax
  useEffect(() => {
    const onScroll = () => setParallaxY(window.scrollY * 0.22);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: 'var(--bg-primary)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: 'clamp(320px, 45vw, 600px)', height: 'clamp(320px, 45vw, 600px)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,169,110,0.10) 0%, rgba(201,169,110,0.02) 60%, transparent 100%)',
        transform: `translateY(${parallaxY * 0.4}px)`,
        transition: 'transform 0.1s linear',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '5%', left: '-8%',
        width: 'clamp(280px, 38vw, 520px)', height: 'clamp(280px, 38vw, 520px)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(107,123,140,0.08) 0%, transparent 70%)',
        transform: `translateY(${-parallaxY * 0.3}px)`,
        transition: 'transform 0.1s linear',
        pointerEvents: 'none',
      }} />

      {/* Noise grain */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Main content */}
      <div className="container-xl" ref={contentRef} style={{ position: 'relative', zIndex: 1, paddingTop: '6rem' }}>
        <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>

          {/* Eyebrow */}
          <div className="hero-eyebrow" style={{ marginBottom: '2rem' }}>
            <span className="pill pill-gold">Available for opportunities · 2026</span>
          </div>

          {/* Name */}
          <h1 className="text-display hero-name" style={{ marginBottom: '1rem' }}>
            Karthikeyan
          </h1>

          {/* Dynamic role */}
          <div className="hero-role" style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
            color: 'var(--accent-warm)',
            marginBottom: '1.75rem',
            minHeight: '2.2em',
            letterSpacing: '-0.01em',
          }}>
            {displayed}<span style={{
              display: 'inline-block', width: '2px', height: '1.1em',
              background: 'var(--accent-gold)', marginLeft: '2px',
              verticalAlign: 'text-bottom',
              animation: 'fadeIn 0.6s ease infinite alternate',
            }} />
          </div>

          {/* Tagline / Story */}
          <div className="hero-tagline" style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
            color: 'var(--text-muted)',
            maxWidth: '720px',
            margin: '0 auto 3.5rem',
            lineHeight: 1.8,
            textAlign: 'center',
          }}>
            {/* Code-inspired Heading */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              marginBottom: '2.5rem',
              color: 'var(--accent-gold)',
              fontFamily: "'DM Mono', monospace",
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.2rem', opacity: 0.5 }}>{'{'}</span>
                <span style={{ letterSpacing: '0.15em', fontWeight: 600, fontSize: '0.85rem' }}>LLM_GENERATED_BIO</span>
                <span style={{ fontSize: '1.2rem', opacity: 0.5 }}>{'}'}</span>
              </div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-faint)', opacity: 0.8, letterSpacing: '0.05em' }}>
                &lt; insight derived from gpt-4o analysis /&gt;
              </span>
            </div>

            <p style={{ marginBottom: '1.25rem' }}>
              Karthikeyan is the kind of person who opens GitHub “just for 5 minutes” and suddenly it’s 3 AM with dozens of tabs open about AI ideas, intelligent systems, futuristic tech, and startup concepts.
            </p>
            <p style={{ marginBottom: '1.25rem' }}>
              He enjoys exploring Artificial Intelligence, automation, modern AI tools, computer vision, and smart workflows — not just learning them, but experimenting with how they can become real-world products.
            </p>
            <p style={{ marginBottom: '1.25rem', fontStyle: 'italic', color: 'var(--accent-warm)' }}>
              Most of the time he’s building AI, training models, testing new ideas, or accidentally breaking his own project while trying to improve “one small thing.”
            </p>
            <p>
              He’s deeply curious about how intelligent systems work and loves exploring everything from neural networks to advanced AI assistants and multimodal experiences. What makes him different is his <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>obsession with experimentation</span> and discovery.
            </p>
          </div>

          {/* CTAs */}
          <div className="hero-ctas" style={{
            display: 'flex', gap: '0.85rem', justifyContent: 'center',
            flexWrap: 'wrap', marginBottom: '3.5rem',
          }}>
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work <ArrowUpRight size={15} />
            </button>
            <a
              href="/Karthikeyan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Download Resume
            </a>
          </div>

          {/* Personality Footer Notes */}
          <div className="animate-fade-up delay-600" style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: '0.78rem',
            color: 'var(--text-faint)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
            marginBottom: '3.5rem',
            opacity: 0.8
          }}>
            <p>· Probably spends more time testing models than sleeping.</p>
            <p>· Definitely says “final version” before retraining the entire system again.</p>
            <p>· Can turn a small experiment into a full overnight AI research project.</p>
          </div>

          {/* Socials */}
          <div className="hero-socials" style={{
            display: 'flex', gap: '0.75rem', justifyContent: 'center',
          }}>
            {[
              { Icon: Github, href: 'https://github.com/karthi24-hub', label: 'GitHub' },
              { Icon: Linkedin, href: 'https://www.linkedin.com/in/karthikeyan-aiml/', label: 'LinkedIn' },
              { Icon: Mail, href: 'mailto:karthi.ai369@gmail.com', label: 'Email' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: '42px', height: '42px', borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-muted)',
                  transition: 'all 200ms ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-tertiary)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'var(--bg-secondary)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Profile image — floating, layered */}
        <div className="hero-image" style={{
          marginTop: '4.5rem',
          display: 'flex', justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{
            position: 'relative',
            animation: 'float 7s ease-in-out infinite',
          }}>
            {/* Outer glow ring */}
            <div style={{
              position: 'absolute', inset: '-8px',
              borderRadius: '50%',
              background: 'conic-gradient(from 0deg, rgba(201,169,110,0.3), rgba(107,123,140,0.15), rgba(201,169,110,0.3))',
              filter: 'blur(2px)',
            }} />
            <img
              src="/pikey.jpg"
              alt="Karthikeyan — AI Engineer"
              style={{
                width: 'clamp(120px, 16vw, 164px)',
                height: 'clamp(120px, 16vw, 164px)',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid rgba(255,255,255,0.9)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.12)',
                position: 'relative',
                zIndex: 1,
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        color: 'var(--text-faint)',
      }}>
        <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
        <ArrowDown size={14} style={{ animation: 'float 2s ease-in-out infinite' }} />
      </div>
    </section>
  );
};

export default Home;
