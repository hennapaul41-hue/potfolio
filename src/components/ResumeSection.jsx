import React from 'react';
import { FileText, Download, CheckCircle2, Sparkles, Eye, Award } from 'lucide-react';
import { downloadResumePDF } from '../utils/generateResume';

const ResumeSection = () => {
  return (
    <section id="resume" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Banner Card */}
        <div className="glass-card" style={{
          padding: '3.5rem 2.5rem',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.85) 100%)',
          border: '1px solid var(--border-glow)',
          borderRadius: '24px',
          position: 'relative',
          overflow: 'hidden'
        }}>

          {/* Background Gradient Circle Accent */}
          <div style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '250px',
            height: '250px',
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            opacity: 0.15,
            filter: 'blur(50px)',
            pointerEvents: 'none'
          }}></div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}>
            
            {/* Left Description */}
            <div>
              <div className="section-badge" style={{ marginBottom: '1rem' }}>
                <FileText size={16} />
                <span>Curriculum Vitae</span>
              </div>

              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, marginBottom: '1rem', color: '#ffffff', lineHeight: 1.2 }}>
                Interested in My Complete <span className="gradient-text">Qualifications?</span>
              </h2>

              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '540px' }}>
                Download my up-to-date professional PDF resume summarizing my BCA academic records, software projects, technical skills in Python & Java, and workshops.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <button
                  onClick={downloadResumePDF}
                  className="btn btn-primary"
                  style={{ padding: '1rem 2.25rem', fontSize: '1.05rem', boxShadow: 'var(--blue-purple-glow)' }}
                >
                  <Download size={20} />
                  <span>Download Resume (PDF)</span>
                </button>
              </div>
            </div>

            {/* Right Resume Preview Box */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="glass-card" style={{
                width: '100%',
                maxWidth: '420px',
                padding: '2rem',
                border: '1px solid var(--border-color)',
                background: 'rgba(9, 13, 22, 0.7)',
                backdropFilter: 'blur(20px)',
                borderRadius: 'var(--radius-lg)'
              }}>
                
                {/* Header info inside preview box */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#ffffff' }}>Henna Mary Paul</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-purple-light)', fontWeight: 600 }}>BCA Candidate</div>
                  </div>
                  <div style={{
                    padding: '0.5rem',
                    borderRadius: '12px',
                    background: 'var(--accent-gradient)',
                    color: '#ffffff'
                  }}>
                    <FileText size={20} />
                  </div>
                </div>

                {/* Highlights inside PDF preview card */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {[
                    { label: 'Degree', val: 'Bachelor of Computer Applications (2024–Present)' },
                    { label: 'Core Skills', val: 'Python, Java, HTML, MySQL, Data Analysis' },
                    { label: 'Key Projects', val: 'Student Management System & Data Analysis' },
                    { label: 'Certificates', val: 'IBM Generative AI Workshop & Leadership' }
                  ].map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {item.label}
                      </span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                        {item.val}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={downloadResumePDF}
                  style={{
                    width: '100%',
                    marginTop: '1.5rem',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(99, 102, 241, 0.15)',
                    border: '1px solid var(--accent-purple)',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(99, 102, 241, 0.3)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)')}
                >
                  <Download size={16} color="var(--accent-purple-light)" />
                  <span>Click to Download Official Resume</span>
                </button>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ResumeSection;
