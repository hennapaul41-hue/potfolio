import React from 'react';
import { GraduationCap, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'De Paul Institute of Science and Technology, Angamaly',
      university: 'Mahatma Gandhi University',
      period: '2024 – Present',
      status: 'Currently Pursuing',
      location: 'Angamaly, Ernakulam, Kerala',
      highlights: [
        'Core Coursework: Data Structures, Object-Oriented Programming (Java/Python), Database Systems & Web Technologies',
        'Active participant in software seminars and workshop training programs',
        'Consistently developing practical application projects alongside academic curriculum'
      ]
    },
    {
      degree: 'Higher Secondary Education',
      institution: "St. Joseph's Higher Secondary School",
      university: 'State Board / Higher Secondary Council',
      period: '2022 – 2024',
      status: 'Completed',
      location: 'Chengal, Kalady, Ernakulam, Kerala',
      highlights: [
        'Completed with strong academic performance foundation',
        'Developed early passion for logic, computer fundamentals, and mathematics',
        'Participated in school leadership activities and student volunteer initiatives'
      ]
    }
  ];

  return (
    <section id="education" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={16} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="section-description">
            My academic journey and educational milestones establishing a solid foundation in computer applications.
          </p>
        </div>

        {/* Timeline Container */}
        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
          
          {/* Vertical Timeline Line */}
          <div style={{
            position: 'absolute',
            top: '20px',
            bottom: '20px',
            left: '24px',
            width: '3px',
            background: 'var(--accent-gradient)',
            borderRadius: 'var(--radius-full)',
            zIndex: 0
          }}></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {educationData.map((edu, index) => (
              <div key={index} style={{ position: 'relative', zIndex: 1, paddingLeft: '4rem' }}>
                
                {/* Timeline Icon Marker */}
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: '0px',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: 'var(--accent-gradient)',
                  border: '4px solid var(--bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: 'var(--blue-purple-glow)'
                }}>
                  <GraduationCap size={24} />
                </div>

                {/* Education Card */}
                <div className="glass-card" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        background: edu.status === 'Currently Pursuing' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                        color: edu.status === 'Currently Pursuing' ? 'var(--accent-blue-light)' : '#10b981',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        marginBottom: '0.6rem'
                      }}>
                        {edu.status}
                      </span>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {edu.degree}
                      </h3>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.4rem 0.9rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--accent-purple-light)'
                    }}>
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  {/* Institution & Location */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      <Building2 size={18} color="var(--accent-blue-light)" />
                      <span>{edu.institution}</span>
                    </div>
                    {edu.university && (
                      <div style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', paddingLeft: '1.6rem' }}>
                        Affiliated to {edu.university}
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', paddingLeft: '0.1rem' }}>
                      <MapPin size={16} />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {edu.highlights.map((h, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          <CheckCircle2 size={16} color="var(--accent-purple-light)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
