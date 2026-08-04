import React, { useState, useEffect } from 'react';
import { Download, Mail, FolderGit2, Sparkles, Code2, Award, Terminal } from 'lucide-react';
import { downloadResumePDF } from '../utils/generateResume';
import creativeDeveloper from '../assets/creative_developer.png';

const Hero = () => {
  // Typing Animation State
  const roles = [
    'BCA Student',
    'Aspiring Software Developer',
    'Python & Web Developer',
    'AI & Data Analysis Enthusiast'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetRole = roles[currentRoleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === targetRole) {
      typingSpeed = 2000; // Pause at full word
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? targetRole.substring(0, currentText.length - 1)
          : targetRole.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="section" style={{ paddingTop: '8.5rem', paddingBottom: '5rem', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      {/* Background glow graphics */}
      <div className="bg-glow-orb bg-glow-blue" style={{ top: '10%', left: '-10%' }}></div>
      <div className="bg-glow-orb bg-glow-purple" style={{ top: '40%', right: '-15%' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}>
          
          {/* Left Column: Text & CTAs */}
          <div>
            {/* Status Badge */}
            <div className="section-badge" style={{ marginBottom: '1.25rem' }}>
              <Sparkles size={16} />
              <span>Available for Software Roles & Projects</span>
            </div>

            {/* Main Greeting & Name */}
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1rem' }}>
              Hi, I'm <br />
              <span className="gradient-text">Henna Mary Paul</span>
            </h1>

            {/* Dynamic Typing Title */}
            <div style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
              fontWeight: 600,
              color: 'var(--accent-purple-light)',
              minHeight: '2.4rem',
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1.5rem',
              fontFamily: 'var(--font-mono)'
            }}>
              <span>{currentText}</span>
              <span className="typing-cursor"></span>
            </div>

            {/* Introduction Paragraph */}
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: '2.25rem',
              maxWidth: '580px'
            }}>
              Passionate BCA student with a strong interest in software development, web technologies, artificial intelligence, and data analysis. I enjoy solving real-world problems by building practical and user-friendly applications.
            </p>

            {/* Hero CTA Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
              <button onClick={downloadResumePDF} className="btn btn-primary">
                <Download size={18} />
                Download Resume
              </button>

              <a href="#contact" className="btn btn-secondary">
                <Mail size={18} />
                Contact Me
              </a>

              <a href="#projects" className="btn btn-outline">
                <FolderGit2 size={18} />
                View Projects
              </a>
            </div>

            {/* Quick Feature Metric Counters */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              padding: '1.25rem',
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              backdropFilter: 'blur(12px)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-blue-light)' }}>3+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Featured Projects</div>
              </div>
              <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-purple-light)' }}>4+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Certifications</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>10+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tech Skills</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Card */}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
              
              {/* Decorative Frame Glow */}
              <div style={{
                position: 'absolute',
                inset: '-10px',
                borderRadius: '28px',
                background: 'var(--accent-gradient)',
                opacity: 0.3,
                filter: 'blur(20px)',
                zIndex: 0
              }}></div>

              {/* Portrait Container */}
              <div className="glass-card" style={{
                position: 'relative',
                zIndex: 1,
                padding: '0.85rem',
                overflow: 'hidden',
                borderRadius: '24px'
              }}>
                <img
                  src={creativeDeveloper}
                  alt="Creative Developer Illustration"
                  style={{
                    width: '100%',
                    height: '420px',
                    objectFit: 'cover',
                    borderRadius: '18px',
                    display: 'block'
                  }}
                />

                {/* Floating Tech Badge 1 */}
                <div className="animate-float" style={{
                  position: 'absolute',
                  top: '1.5rem',
                  left: '-1.5rem',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  backdropFilter: 'blur(16px)',
                  padding: '0.6rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  boxShadow: 'var(--shadow-lg)',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Code2 size={16} color="var(--accent-blue-light)" />
                  </div>
                  <span>Python & Web</span>
                </div>

                {/* Floating Tech Badge 2 */}
                <div className="animate-float" style={{
                  position: 'absolute',
                  bottom: '2rem',
                  right: '-1.2rem',
                  animationDelay: '1.5s',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  backdropFilter: 'blur(16px)',
                  padding: '0.6rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  boxShadow: 'var(--shadow-lg)',
                  fontSize: '0.85rem',
                  fontWeight: 600
                }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Award size={16} color="var(--accent-purple-light)" />
                  </div>
                  <span>BCA @ De Paul</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
