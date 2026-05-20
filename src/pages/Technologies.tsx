import React from 'react';
import { Cpu, Database, Layers, Code, Zap, Globe, Shield, Terminal, MessageSquare, Workflow } from 'lucide-react';

const Tools: React.FC = () => {
  const stack = [
    {
      category: 'Core AI / ML',
      icon: <Cpu size={20} />,
      tools: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'HuggingFace', 'OpenAI API']
    },
    {
      category: 'RAG & Orchestration',
      icon: <Layers size={20} />,
      tools: ['LangChain', 'LlamaIndex', 'LangGraph', 'Agentic Workflows', 'Semantic Chunking']
    },
    {
      category: 'Vector Databases',
      icon: <Database size={20} />,
      tools: ['Pinecone', 'ChromaDB', 'Milvus', 'Weaviate']
    },
    {
      category: 'Full Stack & Deployment',
      icon: <Globe size={20} />,
      tools: ['Next.js', 'FastAPI', 'Docker', 'AWS Bedrock', 'Vercel']
    }
  ];

  const workflows = [
    {
      title: 'Multimodal RAG Pipelines',
      description: 'End-to-end data ingestion, semantic embedding, and real-time retrieval optimization.',
      icon: <Workflow size={18} />
    },
    {
      title: 'Agentic Problem Solving',
      description: 'Designing autonomous agents with loop-based reasoning and tool-calling capabilities.',
      icon: <Terminal size={18} />
    },
    {
      title: 'Empathetic AI Design',
      description: 'Focusing on human-centered AI interfaces with strict safety and guardrail implementations.',
      icon: <MessageSquare size={18} />
    }
  ];

  return (
    <section id="technologies" className="section-pad" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container-xl">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Left: Engineering Stack */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ width: '40px', height: '1px', background: 'var(--accent-gold)' }}></span>
              <span className="text-caption">The Stack</span>
            </div>
            <h2 className="text-headline" style={{ marginBottom: '3rem' }}>
              Built for <span style={{ color: 'var(--accent-gold)' }}>Intelligence</span>.
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {stack.map((item, idx) => (
                <div key={idx} style={{
                  background: 'white',
                  padding: '1.5rem',
                  borderRadius: '16px',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ color: 'var(--accent-warm)' }}>{item.icon}</div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{item.category}</h3>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {item.tools.map((tool, tIdx) => (
                      <span key={tIdx} className="pill" style={{ fontSize: '0.7rem' }}>{tool}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Methodology / Vision */}
          <div style={{ paddingTop: '2rem' }}>
            <div style={{ background: 'var(--bg-tertiary)', padding: '3rem', borderRadius: '32px', position: 'relative', overflow: 'hidden' }}>
              {/* Decorative accent */}
              <div style={{
                position: 'absolute', top: '-20%', right: '-20%', width: '200px', height: '200px',
                background: 'rgba(201,169,110,0.1)', borderRadius: '50%', filter: 'blur(40px)'
              }}></div>

              <h3 className="text-title" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Zap size={20} style={{ color: 'var(--accent-gold)' }} /> Modern Architecture
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {workflows.map((flow, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1.25rem' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px', background: 'white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      color: 'var(--text-primary)', border: '1px solid var(--border-subtle)'
                    }}>
                      {flow.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.5rem' }}>{flow.title}</h4>
                      <p className="text-body" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{flow.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: '3.5rem',
                padding: '1.5rem',
                border: '1px dashed var(--accent-warm)',
                borderRadius: '16px',
                textAlign: 'center'
              }}>
                <p className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--accent-warm)' }}>
                  {`// optimizing for semantic density...`}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Tools;