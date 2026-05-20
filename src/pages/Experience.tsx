import React, { useLayoutEffect, useRef } from 'react';
import { Calendar, MapPin, Award, Users, ChevronRight, Briefcase, History, Compass } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      title: 'AI Engineer',
      company: 'Shoptainment',
      location: 'Remote',
      period: 'Jan 2025 – Present',
      type: 'Full-time',
      description: 'Developing multimodal AI systems and visual search pipelines for real-time product understanding and intelligent recommendations.',
      achievements: [
        'Developed multimodal AI systems combining computer vision and LLMs',
        'Built visual search and recommendation pipelines using OpenCV and embeddings',
        'Designed scalable FastAPI and Flask backend services for AI inference',
        'Handled deployment optimization and production-level AI system integration'
      ],
      technologies: ['Multimodal AI', 'OpenCV', 'FastAPI', 'Flask', 'Vector Retrieval'],
      color: '#C9A96E',
    },
    {
      title: 'AI Systems Engineer',
      company: 'Independent Projects',
      location: 'Remote',
      period: 'Jan 2025 – Present',
      type: 'Self-Employed',
      description: 'Building autonomous AI agents, RAG pipelines, and backend systems for real-time AI workflows.',
      achievements: [
        'Designed agentic AI systems with reasoning, tool execution, and memory',
        'Built RAG pipelines using embeddings and vector databases',
        'Developed real-time AI workflows with FastAPI and Flask backends',
        'Handled end-to-end deployment, monitoring, and performance optimization'
      ],
      technologies: ['Agentic AI', 'RAG', 'FastAPI', 'LangChain', 'Docker'],
      color: '#8C7B6B',
    },
    {
      title: 'AI Engineer',
      company: 'Marchelo Tech',
      location: 'Trichy, India',
      period: 'Jul 2024 – Mar 2025',
      type: 'Full-time',
      description: 'Engineering intelligent systems and leading AI workshops: building agentic prototypes and production-ready data pipelines.',
      achievements: [
        'Developed high-performance AI algorithms and agentic prototypes for core projects',
        'Mentored 10+ team members in machine learning frameworks (Pandas, Scikit-learn)',
        'Optimized model evaluation workflows, reducing iteration time by 30%'
      ],
      technologies: ['Python', 'NumPy', 'FastAPI', 'Docker', 'MLOps'],
      color: '#1C1917',
    },
    {
      title: 'Automation Intern (AMR)',
      company: 'Robonetics Automation Solutions',
      location: 'Trichy, India',
      period: 'Jan 2024 – Mar 2024',
      type: 'Internship',
      description: 'Pioneered Autonomous Mobile Robot (AMR) solutions for next-gen warehouse applications.',
      achievements: [
        'Implemented sub-second latency IR line-following logic on Arduino',
        'Integrated multiple hardware interfaces for seamless robot control',
        'Resolved complex electrical and mechanical constraints in R&D'
      ],
      technologies: ['C++', 'Arduino', 'IoT', 'Embedded C'],
      color: '#6B7B8C',
    },
    {
      title: 'AI Project Associate',
      company: 'Kadhir Agro Project (EDC)',
      location: 'Trichy, TN, India',
      period: 'Feb 2023 – Oct 2023',
      type: 'Startup Incubation',
      description: 'Developing AI-driven sustainable agriculture solutions in an industry-connected incubator.',
      achievements: [
        'Secured finalist position at Olimayam 2.0 entrepreneurship event',
        'Successfully signed MoU with Anna University for incubation support',
        'Engineered core AI strategy for automated agricultural monitoring'
      ],
      technologies: ['AI Strategy', 'MVP Design', 'Robotics'],
      color: '#C9A96E',
    },
    {
      title: 'Machine Learning Engineer',
      company: 'TCR Innovation',
      location: 'Remote',
      period: 'Dec 2022 – Mar 2023',
      type: 'Internship',
      description: 'Delivering predictive analytics solutions to solve real-world industrial challenges.',
      achievements: [
        'Achieved 95% model accuracy for time-critical automation predictions',
        'Automated large-scale data cleansing and transformation pipelines',
        'Visualized complex datasets for stakeholder decision-making'
      ],
      technologies: ['Scikit-learn', 'Pandas', 'Matplotlib'],
      color: '#44403C',
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.exp-item');

      items.forEach((item: any, i: number) => {
        gsap.fromTo(item,
          {
            opacity: 0,
            y: 40,
            x: i % 2 === 0 ? -30 : 30
          },
          {
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              end: 'top 15%',
              toggleActions: 'play none none reverse',
            },
            opacity: 1,
            y: 0,
            x: 0,
            duration: 1.2,
            ease: 'power3.out'
          }
        );
      });

      // Vertical line animation
      gsap.fromTo('.timeline-line',
        { scaleY: 0 },
        {
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 20%',
            scrub: 1.5,
          },
          scaleY: 1,
          transformOrigin: 'top center',
          duration: 2.5,
          ease: 'none'
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={containerRef} className="section-pad relative overflow-hidden">
      <div className="container-lg">

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Compass size={18} style={{ color: 'var(--accent-gold)' }} />
            <span className="text-caption">The Journey</span>
          </div>
          <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '2rem' }}>
            Professional <span style={{ fontStyle: 'italic', color: 'var(--accent-warm)' }} className="font-serif">Track Record</span>.
          </h2>
          <p className="text-body" style={{ maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem', color: 'var(--text-muted)' }}>
            A timeline of continuous growth and technical leadership in AI, robotics, and complex automation.
          </p>
        </div>

        <div ref={timelineRef} style={{ position: 'relative' }}>
          {/* Central Vertical Line */}
          <div className="timeline-line" style={{
            position: 'absolute',
            left: '32px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'var(--accent-gold)',
            opacity: 0.2,
            zIndex: 0
          }} className="md:left-1/2 transform md:-translate-x-1/2" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="exp-item"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'flex-start',
                  zIndex: 1
                }}
                className={`flex gap-8 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline Dot */}
                <div style={{
                  position: 'absolute',
                  left: '32px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: 'var(--accent-gold)',
                  marginTop: '10px',
                  boxShadow: '0 0 15px var(--accent-gold)'
                }} className="md:left-1/2 transform md:-translate-x-1/2" />

                {/* Content Card */}
                <div style={{
                  marginLeft: '64px',
                }} className="md:ml-0 md:w-[45%] text-left">
                  <div style={{
                    background: 'var(--bg-secondary)',
                    padding: '2.5rem',
                    borderRadius: '24px',
                    border: '1px solid var(--border-subtle)',
                    transition: 'all 300ms ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }} onMouseEnter={e => {
                    const t = e.currentTarget as HTMLElement;
                    t.style.borderColor = 'var(--accent-gold)';
                    t.style.transform = 'translateY(-5px)';
                    t.style.boxShadow = 'var(--shadow-md)';
                  }} onMouseLeave={e => {
                    const t = e.currentTarget as HTMLElement;
                    t.style.borderColor = 'var(--border-subtle)';
                    t.style.transform = 'translateY(0)';
                    t.style.boxShadow = 'none';
                  }}>
                    {/* Period Label */}
                    <div className="pill pill-gold" style={{ marginBottom: '1.5rem', fontSize: '0.7rem' }}>
                      {exp.period}
                    </div>

                    <h3 className="text-title" style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                      {exp.title}
                    </h3>

                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      color: 'var(--accent-warm)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1.25rem'
                    }}>
                      <Briefcase size={14} /> {exp.company}
                    </div>

                    <p className="text-body" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                      {exp.achievements.map((ach, i) => (
                        <div key={i} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          <ChevronRight size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                          {ach}
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {exp.technologies.map((tech, i) => (
                        <span key={i} style={{
                          fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.05em',
                          textTransform: 'uppercase', color: 'var(--text-faint)',
                          padding: '0.2rem 0.6rem', borderRadius: '4px', background: 'white',
                          border: '1px solid var(--border-subtle)'
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty space for alternate layout */}
                <div className="hidden md:block w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          #experience [style*="margin-left: 64px"] { margin-left: 0 !important; }
        }
      `}</style>
    </section>
  );
};

export default Experience;
