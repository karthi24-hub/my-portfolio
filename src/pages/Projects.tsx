import React from 'react';
import { ExternalLink, Github, Leaf, Droplets, Factory, ShieldAlert, Cpu, BaggageClaim, Search } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'AgriGuard: Leaf Disease Detector',
      description: 'Advanced deep learning-based quality diagnostic system designed to detect plant pathologies from images. Features a customized CNN architecture and seamless IoT edge integration for real-time agricultural monitoring.',
      technologies: ['TF/Keras', 'Streamlit', 'OpenCV', 'IoT (ESP32)'],
      stats: ['96% Accuracy', 'Edge Optimzed'],
      icon: <Leaf size={24} />,
      color: '#4ADE80',
      github: 'https://github.com/karthi24-hub/leaf-disease-detector',
      demo: '#',
    },
    {
      title: 'Aquashield AI: Contamination Watch',
      description: 'A multi-layered high-fidelity AI-IoT solution for water safety. Leverages Random Forest Classifiers and Gemini LLM diagnostics to analyze telemetry from hardware sensors across a React dashboard.',
      technologies: ['FastAPI', 'Scikit-learn', 'Gemini API', 'IoT'],
      stats: ['Real-time Monitoring', 'LLM Insights'],
      icon: <Droplets size={24} />,
      color: '#3B82F6',
      github: 'https://github.com/karthi24-hub/ai-based-water-contamination-with-IOT-integration',
      demo: '#',
    },
    {
      title: 'Industrial Defect Detector',
      description: 'Automated manufacturing quality inspection implementing Vision Transformers (ViT). Features attention-driven active learning and Arduino-driven hardware mechanisms for physical defective part sorting.',
      technologies: ['PyTorch (ViT)', 'Active Learning', 'Flask', 'Arduino'],
      stats: ['Attention Mapping', 'Physics-based Sorting'],
      icon: <Factory size={24} />,
      color: '#EF4444',
      github: 'https://github.com/karthi24-hub/Industry-based-defect-detection',
      demo: '#',
    },
    {
      title: 'AI Phishing Shield (BERT)',
      description: 'State-of-the-art NLP defensive layer combining BERT Transformers and Google Gemini API to analyze and flag malicious URLs and suspicious email content across a premium React interface.',
      technologies: ['React', 'BERT', 'Gemini API', 'NLP'],
      stats: ['Transformer Based', 'Gemini Guard'],
      icon: <ShieldAlert size={24} />,
      color: '#F97316',
      github: 'https://github.com/karthi24-hub/antiphising-detction-using-bert-model-with-gemini-ai-',
      demo: '#',
    },
    {
      title: 'Edge YOLOv8 Detection',
      description: 'Custom-trained YOLOv8 computer vision module optimized for hyper-fast latency on edge devices. Designed for real-time visual tracking with minimal computational footprint.',
      technologies: ['YOLOv8', 'PyTorch', 'OpenCV', 'Python'],
      stats: ['<30ms Latency', 'Custom Trained'],
      icon: <Search size={24} />,
      color: '#A855F7',
      github: 'https://github.com/karthi24-hub/yolo-realtime-detection',
      demo: '#',
    },
    {
      title: 'Fashion ML Data Pipeline',
      description: 'Automated batch preprocessing pipeline constructing ML-ready datasets for fashion recommendation systems. Programmatically manages segmentation, cropping, and background removal at scale.',
      technologies: ['Python', 'OpenCV', 'Pillow', 'Pandas'],
      stats: ['Batch Processing', 'Automated Segment'],
      icon: <BaggageClaim size={24} />,
      color: '#EC4899',
      github: 'https://github.com/karthi24-hub/fashion-catlog-pipeline',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="section-pad">
      <div className="container-xl">
        {/* Section Header */}
        <div style={{ marginBottom: '5rem', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ width: '40px', height: '1px', background: 'var(--accent-gold)' }}></span>
            <span className="text-caption">GitHub Contributions</span>
          </div>
          <h2 className="text-headline" style={{ maxWidth: '600px' }}>
            Transforming <span style={{ color: 'var(--accent-gold)', fontStyle: 'italic', fontWeight: 400 }} className="font-serif">open-source</span> code into production-grade systems.
          </h2>
        </div>

        {/* Project Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
          gap: '2.5rem'
        }}>
          {projects.map((project, index) => (
            <div
              key={index}
              className="animate-fade-up"
              style={{
                animationDelay: `${index * 100}ms`,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background: 'var(--bg-secondary)',
                borderRadius: '24px',
                padding: '2rem',
                border: '1px solid var(--border-subtle)',
                transition: 'all 400ms var(--ease-out-quart)',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                const target = e.currentTarget as HTMLElement;
                target.style.transform = 'translateY(-8px)';
                target.style.boxShadow = 'var(--shadow-lg)';
                target.style.borderColor = 'var(--border-medium)';
              }}
              onMouseLeave={(e) => {
                const target = e.currentTarget as HTMLElement;
                target.style.transform = 'translateY(0)';
                target.style.boxShadow = 'none';
                target.style.borderColor = 'var(--border-subtle)';
              }}
            >
              {/* Project Icon */}
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: project.color,
                marginBottom: '1.5rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
              }}>
                {project.icon}
              </div>

              {/* Title & Desc */}
              <h3 className="text-title" style={{ marginBottom: '1rem' }}>{project.title}</h3>
              <p className="text-body" style={{ fontSize: '0.94rem', flexGrow: 1, marginBottom: '2rem' }}>
                {project.description}
              </p>

              {/* Stats / Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {project.stats.map((stat, i) => (
                  <span key={i} className="pill" style={{ fontSize: '0.7rem', background: 'white' }}>{stat}</span>
                ))}
              </div>

              {/* Technologies */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '2rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)'
              }}>
                {project.technologies.map((tech, i) => (
                  <span key={i} style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--border-medium)' }}></div>
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', flex: 1, justifyContent: 'center' }}
                >
                  <Github size={14} /> Repository
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Subsection Preview */}
        <div style={{ marginTop: '8rem', textAlign: 'center' }}>
          <p className="text-caption" style={{ marginBottom: '1.5rem' }}>Want to see more?</p>
          <a href="https://github.com/karthi24-hub" target="_blank" rel="noopener noreferrer" className="shimmer-text" style={{ fontSize: '1.1rem', fontWeight: 500, textDecoration: 'none' }}>
            Visit my full GitHub profile →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;