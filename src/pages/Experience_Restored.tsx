import React, { useLayoutEffect, useRef } from 'react';
import { Calendar, MapPin, Award, Users, ChevronRight, Briefcase } from 'lucide-react';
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
      period: 'Jan 2025 ΓÇô Present',
      type: 'Full-time',
      description: 'Developing multimodal AI systems and visual search pipelines for real-time product understanding and intelligent recommendations.',
      achievements: [
        'Developed multimodal AI systems combining computer vision and LLMs',
        'Built visual search and recommendation pipelines using OpenCV and embeddings',
        'Designed scalable FastAPI and Flask backend services for AI inference',
        'Handled deployment optimization and production-level AI system integration'
      ],
      technologies: ['Multimodal AI', 'OpenCV', 'FastAPI', 'Flask', 'Vector Retrieval'],
      gradient: 'from-orange-500 to-rose-600',
    },
    {
      title: 'AI Systems Engineer',
      company: 'Independent Projects',
      location: 'Remote',
      period: 'Jan 2025 ΓÇô Present',
      type: 'Self-Employed',
      description: 'Building autonomous AI agents, RAG pipelines, and backend systems for real-time AI workflows.',
      achievements: [
        'Designed agentic AI systems with reasoning, tool execution, and memory',
        'Built RAG pipelines using embeddings and vector databases',
        'Developed real-time AI workflows with FastAPI and Flask backends',
        'Handled end-to-end deployment, monitoring, and performance optimization'
      ],
      technologies: ['Agentic AI', 'RAG', 'FastAPI', 'LangChain', 'Docker'],
      gradient: 'from-fuchsia-500 to-purple-600',
    },
    {
      title: 'AI Engineer',
      company: 'Marchelo Tech',
      location: 'Trichy, India',
      period: 'Jul 2024 ΓÇô Mar 2025',
      type: 'Full-time',
      description: 'Engineering intelligent systems and leading AI workshops: building agentic prototypes and production-ready data pipelines.',
      achievements: [
        'Developed high-performance AI algorithms and agentic prototypes for core projects',
        'Mentored 10+ team members in machine learning frameworks (Pandas, Scikit-learn)',
        'Optimized model evaluation workflows, reducing iteration time by 30%'
      ],
      technologies: ['Python', 'NumPy', 'FastAPI', 'Docker', 'MLOps'],
      gradient: 'from-blue-600 to-indigo-600',
    },
    {
      title: 'Automation Intern (AMR)',
      company: 'Robonetics Automation Solutions',
      location: 'Trichy, India',
      period: 'Jan 2024 ΓÇô Mar 2024',
      type: 'Internship',
      description: 'Pioneered Autonomous Mobile Robot (AMR) solutions for next-gen warehouse applications.',
      achievements: [
        'Implemented sub-second latency IR line-following logic on Arduino',
        'Integrated multiple hardware interfaces for seamless robot control',
        'Resolved complex electrical and mechanical constraints in R&D'
      ],
      technologies: ['C++', 'Arduino', 'IoT', 'Embedded C'],
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'AI Project Associate',
      company: 'Kadhir Agro Project (EDC)',
      location: 'Trichy, TN, India',
      period: 'Feb 2023 ΓÇô Oct 2023',
      type: 'Startup Incubation',
      description: 'Developing AI-driven sustainable agriculture solutions in an industry-connected incubator.',
      achievements: [
        'Secured finalist position at Olimayam 2.0 entrepreneurship event',
        'Successfully signed MoU with Anna University for incubation support',
        'Engineered core AI strategy for automated agricultural monitoring'
      ],
      technologies: ['AI Strategy', 'MVP Design', 'Robotics'],
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Machine Learning Engineer',
      company: 'TCR Innovation',
      location: 'Remote',
      period: 'Dec 2022 ΓÇô Mar 2023',
      type: 'Internship',
      description: 'Delivering predictive analytics solutions to solve real-world industrial challenges.',
      achievements: [
        'Achieved 95% model accuracy for time-critical automation predictions',
        'Automated large-scale data cleansing and transformation pipelines',
        'Visualized complex datasets for stakeholder decision-making'
      ],
      technologies: ['Scikit-learn', 'Pandas', 'Matplotlib'],
      gradient: 'from-indigo-500 to-purple-600',
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.exp-item');

      items.forEach((item: any, i: number) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            end: 'top 15%',
            toggleActions: 'play none none reverse',
          },
          x: i % 2 === 0 ? -100 : 100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });

      // Vertical line animation
      gsap.from('.timeline-line', {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 70%',
          end: 'bottom 20%',
          scrub: true,
        },
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 2,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-32 relative bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Career Journey</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A timeline of continuous growth and technical leadership in AI and automation.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div className="timeline-line absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent" />

          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`exp-item relative flex items-center gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 z-10 border-4 border-slate-950 shadow-blue-500/50 shadow-lg" />

                <div className={`ml-16 md:ml-0 md:w-[45%] ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="group glass-card rounded-3xl p-8 hover:bg-slate-900/60 transition-all duration-500 hover:border-blue-500/30 overflow-hidden relative">
                    <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity`}>
                      <Briefcase size={80} />
                    </div>

                    <div className={`inline-flex items-center px-4 py-1 rounded-full text-xs font-bold mb-6 bg-gradient-to-r ${exp.gradient} text-white`}>
                      {exp.period}
                    </div>

                    <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                      {exp.title}
                    </h3>

                    <div className={`flex items-center gap-2 mb-4 text-slate-300 font-semibold ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      <Users size={16} className="text-blue-400" /> {exp.company}
                    </div>

                    <p className="text-slate-400 mb-8 leading-relaxed italic">
                      {exp.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      {exp.achievements.map((ach, i) => (
                        <div key={i} className={`flex gap-3 text-sm text-slate-400 ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : 'md:flex-row'}`}>
                          <ChevronRight size={14} className="text-blue-500 flex-shrink-0 mt-1" />
                          {ach}
                        </div>
                      ))}
                    </div>

                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      {exp.technologies.map((tech, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-800/50 text-slate-400 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-slate-700/50">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="hidden md:block w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
