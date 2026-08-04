import React from 'react';
import { Award, Brain, Sparkles, Users, BookOpen, CheckCircle, ShieldCheck } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: 'IBM SkillsBuild – Generative AI Workshop',
      issuer: 'IBM SkillsBuild',
      category: 'Artificial Intelligence',
      icon: <Brain size={26} color="var(--accent-blue-light)" />,
      badge: 'Verified Credential',
      desc: 'Hands-on practical workshop covering Generative AI models, prompt engineering, LLM architectures, and ethical AI development.'
    },
    {
      title: 'AI in the Creative Era Workshop',
      issuer: 'Technical Innovation Summit',
      category: 'Emerging Tech',
      icon: <Sparkles size={26} color="var(--accent-purple-light)" />,
      badge: 'Workshop Certificate',
      desc: 'Explored multi-modal AI tools, creative generative techniques, and neural network applications for digital media & software synthesis.'
    },
    {
      title: 'Leadership and Enrichment Programme',
      issuer: 'De Paul Institute & Student Body',
      category: 'Professional Soft Skills',
      icon: <Users size={26} color="var(--accent-cyan)" />,
      badge: 'Leadership Award',
      desc: 'Intensive programme focused on team building, decision making under pressure, strategic communication, and student leadership.'
    },
    {
      title: 'CSA Library Digitization Volunteer',
      issuer: 'Computer Science Association',
      category: 'Volunteer Service',
      icon: <BookOpen size={26} color="#10b981" />,
      badge: 'Community Volunteer',
      desc: 'Contributed to digitizing academic resources, managing catalog database entries, and organizing electronic library repositories.'
    }
  ];

  return (
    <section id="certificates" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Award size={16} />
            <span>Honors & Training</span>
          </div>
          <h2 className="section-title">
            Certificates & <span className="gradient-text">Workshops</span>
          </h2>
          <p className="section-description">
            Recognitions, professional workshops, and volunteer programs enhancing my technical and personal growth.
          </p>
        </div>

        {/* Certificates Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                {/* Header Row: Icon & Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '16px',
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {cert.icon}
                  </div>

                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.3rem 0.7rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(99, 102, 241, 0.12)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--accent-purple-light)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}>
                    <ShieldCheck size={13} />
                    <span>{cert.badge}</span>
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.4rem', color: 'var(--text-primary)', lineHeight: 1.35 }}>
                  {cert.title}
                </h3>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent-blue-light)', marginBottom: '1rem' }}>
                  Issued by {cert.issuer}
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {cert.desc}
                </p>
              </div>

              {/* Bottom Verification Label */}
              <div style={{
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-muted)'
              }}>
                <CheckCircle size={15} color="#10b981" />
                <span>Certified Completion</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certificates;
