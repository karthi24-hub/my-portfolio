import React, { useEffect } from 'react';
import {
  Code, Database, Cpu, Zap, BrainCircuit, Sparkles,
  Workflow, PlugZap, ServerCog, Mic2, Layers, Globe, Cloud
} from 'lucide-react';

const Technologies: React.FC = () => {
  const techCategories = [
    {
      title: 'Agentic AI & Autonomy',
      icon: <BrainCircuit className="h-8 w-8" />,
      gradient: 'from-blue-500 to-indigo-600',
      technologies: ['Autonomous Agents', 'LangGraph', 'AutoGPT', 'ReAct Prompting', 'Tool Use', 'Prompt Engineering', 'RAG Pipelines', 'Multimodal AI'],
    },
    {
      title: 'LLMs & Generative AI',
      icon: <Sparkles className="h-8 w-8" />,
      gradient: 'from-purple-500 to-pink-600',
      technologies: ['GPT-4 & GPT-3.5', 'Claude 3.5 Sonnet', 'Gemini 1.5 Pro', 'Llama 3 (Meta)', 'OpenRouter', 'Hugging Face', 'OpenAI APIs'],
    },
    {
      title: 'AI Audio & Voice',
      icon: <Mic2 className="h-8 w-8" />,
      gradient: 'from-rose-500 to-orange-500',
      technologies: ['ElevenLabs', 'OpenAI Whisper', 'Sunno AI', 'Bark', 'Voice Cloning'],
    },
    {
      title: 'Orchestration & Workflow',
      icon: <Workflow className="h-8 w-8" />,
      gradient: 'from-cyan-500 to-blue-500',
      technologies: ['n8n (Advanced)', 'LangChain', 'FlowiseAI', 'Zapier', 'Make.com', 'Workflow Automation'],
    },
    {
      title: 'Data & Vector Stores',
      icon: <Layers className="h-8 w-8" />,
      gradient: 'from-teal-500 to-emerald-600',
      technologies: ['Pinecone', 'Weaviate', 'ChromaDB', 'PostgreSQL (pgvector)', 'MongoDB', 'MySQL', 'SQLite', 'Firebase'],
    },
    {
      title: 'Backend & APIs',
      icon: <ServerCog className="h-8 w-8" />,
      gradient: 'from-slate-600 to-slate-900',
      technologies: ['FastAPI (Python)', 'Flask', 'Node.js', 'Webhooks', 'RESTful APIs', 'Async Processing', 'Python'],
    },
    {
      title: 'Frontend & Experience',
      icon: <Globe className="h-8 w-8" />,
      gradient: 'from-indigo-500 to-blue-500',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    },
    {
      title: 'Machine Learning Core',
      icon: <Cpu className="h-8 w-8" />,
      gradient: 'from-amber-500 to-orange-600',
      technologies: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Pandas', 'Computer Vision', 'Deep Learning', 'OpenCV'],
    },
    {
      title: 'Deployment & DevOps',
      icon: <Cloud className="h-8 w-8" />,
      gradient: 'from-indigo-600 to-sky-500',
      technologies: ['Docker', 'AWS', 'Linux', 'Git', 'GitHub', 'CI/CD Pipelines'],
    }
  ];

  useEffect(() => {
    // Keeping static for high reliability across browsers/devices
  }, []);

  return (
    <section id="technologies" className="py-32 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Tech Ecosystem</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A power-stack built for scale, intelligence, and autonomous operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((category, index) => (
            <div
              key={index}
              className="group glass-card rounded-3xl p-8 hover:bg-slate-900/60 transition-all duration-500 border border-slate-800/50 hover:border-blue-500/30"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 shadow-lg`}>
                {category.icon}
              </div>

              <h3 className="text-lg font-bold mb-6 text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.technologies.map((tech, techIndex) => (
                  <div
                    key={techIndex}
                    className="px-3 py-1.5 bg-slate-900/80 border border-slate-800 rounded-lg text-[11px] font-bold text-slate-400 group-hover:text-slate-200 transition-colors cursor-default"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Industrial Stats */}
        <div className="mt-32 stats-container grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-slate-800 pt-16">
          {[
            { number: 'AI Agents', label: 'Architecture Specialist' },
            { number: 'RAG', label: 'Pipeline Optimization' },
            { number: 'LLMOps', label: 'Production Ready' },
            { number: 'Robotics', label: 'Edge Computing' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-black gradient-text mb-2 uppercase tracking-tighter">
                {stat.number}
              </div>
              <div className="text-slate-500 uppercase tracking-widest text-[10px] font-black">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;