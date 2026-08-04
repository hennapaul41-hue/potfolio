import React from 'react';
import { User, GraduationCap, Target, Lightbulb, Heart, CheckCircle2 } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap size={24} color="var(--accent-blue-light)" />,
      title: "Academic Focus",
      desc: "Pursuing BCA at De Paul Institute of Science & Technology under Mahatma Gandhi University."
    },
    {
      icon: <Target size={24} color="var(--accent-purple-light)" />,
      title: "Career Goal",
      desc: "Aiming to become a skilled software developer building impactful, user-centric software solutions."
    },
    {
      icon: <Lightbulb size={24} color="var(--accent-cyan)" />,
      title: "Continuous Learning",
      desc: "Exploring AI workshops, data science libraries, and modern web application development."
    }
  ];

  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <User size={16} />
            <span>Get To Know Me</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Henna Mary Paul</span>
          </h2>
          <p className="section-description">
            Passionate developer, fast learner, and computer application undergraduate dedicated to craftsmanship.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          alignItems: 'stretch'
        }}>
          
          {/* Main About Story Card */}
          <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.4rem 1rem',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(139, 92, 246, 0.1)',
                color: 'var(--accent-purple-light)',
                fontWeight: 600,
                fontSize: '0.875rem',
                marginBottom: '1.5rem'
              }}>
                <Heart size={16} />
                <span>My Journey & Vision</span>
              </div>

              <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.25rem', lineHeight: 1.3 }}>
                Bridging Academic Foundation with Real-World Software Solutions
              </h3>

              <p style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: '1.5rem'
              }}>
                I am currently pursuing a Bachelor of Computer Applications at De Paul Institute of Science and Technology, Angamaly under Mahatma Gandhi University. I enjoy learning new technologies, developing software applications, and continuously improving my technical skills.
              </p>

              <p style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: '2rem'
              }}>
                My goal is to become a skilled software developer and contribute to innovative projects that make a positive impact. Whether it's designing clean databases, analyzing complex datasets, or crafting intuitive web interfaces, I strive for quality and precision.
              </p>
            </div>

            {/* Quick Checkpoints */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
              {['Clean Code & Logic', 'Data Science & AI Focus', 'Team Collaboration', 'Adaptive Problem Solver'].map((point, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                  <CheckCircle2 size={16} color="var(--accent-blue-light)" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlight Cards Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {highlights.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.75rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
