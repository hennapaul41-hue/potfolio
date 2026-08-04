import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Database, Code, BarChart2, ArrowRight } from 'lucide-react';
import ProjectModal from './ProjectModal';
import studentSystemImg from '../assets/student_system.png';
import portfolioImg from '../assets/portfolio_preview.png';
import dataAnalysisImg from '../assets/data_analysis.png';
import { Github } from './BrandIcons';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'student-system',
      title: 'Student Management System',
      category: 'Software Application',
      icon: <Database size={22} color="var(--accent-blue-light)" />,
      image: studentSystemImg,
      description: 'A robust database-driven software built using Python and MySQL to efficiently manage student records with full CRUD operations.',
      longDescription: 'The Student Management System is designed to automate and simplify academic record-keeping. Built with a clean Python graphical user interface coupled with a relational MySQL backend, it allows educational administrators to perform Create, Read, Update, and Delete (CRUD) operations securely and efficiently.',
      tech: ['Python', 'MySQL', 'Relational Database', 'CRUD Operations', 'GUI Architecture'],
      features: [
        'Complete CRUD database operations',
        'Student profile creation & updates',
        'Fast SQL querying & search filtering',
        'Intuitive interface for non-technical users'
      ],
      github: 'https://github.com/hennamarypaul/student-management-system',
      demo: '#projects'
    },
    {
      id: 'portfolio-website',
      title: 'Personal Portfolio Website',
      category: 'Web Development',
      icon: <Code size={22} color="var(--accent-purple-light)" />,
      image: portfolioImg,
      description: 'A modern, responsive portfolio website crafted using React, HTML5, CSS3, and JavaScript featuring glassmorphism cards and smooth theme toggle.',
      longDescription: 'Developed to showcase academic achievements, software projects, and technical skills. Built with modern React architecture, custom CSS design system, dark/light theme switching, typing header animations, and automated PDF resume downloads.',
      tech: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Glassmorphism', 'Responsive Design'],
      features: [
        'Dark/Light mode theme persistence',
        'Dynamic typing header animation',
        'Instant PDF resume generator',
        'Interactive project modal overlays',
        'Fluid responsive design across devices'
      ],
      github: 'https://github.com/hennamarypaul/personal-portfolio',
      demo: '#home'
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis Project',
      category: 'Data Science & AI',
      icon: <BarChart2 size={22} color="var(--accent-cyan)" />,
      image: dataAnalysisImg,
      description: 'Data cleaning using Pandas and data visualization using Matplotlib to generate meaningful analytical reports and key insights.',
      longDescription: 'An exploratory data analysis project highlighting data wrangling, missing data imputation, and statistical visualization. Developed inside Jupyter Notebooks with Pandas and Matplotlib to extract actionable trends and present clear data reports.',
      tech: ['Python', 'Pandas', 'Matplotlib', 'Jupyter Notebook', 'Data Wrangling', 'Visualization'],
      features: [
        'Data cleaning & null value handling',
        'Interactive heatmaps & trend line graphs',
        'Statistical distribution plots',
        'Automated insights report generation'
      ],
      github: 'https://github.com/hennamarypaul/data-analysis-project',
      demo: '#projects'
    }
  ];

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={16} />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-description">
            Explore my recent software applications, web developments, and data analysis projects.
          </p>
        </div>

        {/* Projects Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                overflow: 'hidden'
              }}
            >
              <div>
                {/* Image Container with Hover Overlay */}
                <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    padding: '0.35rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(9, 13, 22, 0.75)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)'
                  }}>
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      padding: '0.5rem',
                      borderRadius: '10px',
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      display: 'flex'
                    }}>
                      {project.icon}
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {project.title}
                    </h3>
                  </div>

                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                    {project.tech.map((t, idx) => (
                      <span key={idx} style={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--accent-purple-light)'
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{
                padding: '1.25rem 1.75rem',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(0, 0, 0, 0.15)'
              }}>
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--accent-blue-light)',
                    cursor: 'pointer'
                  }}
                >
                  <span>Details & Highlights</span>
                  <ArrowRight size={16} />
                </button>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '0.45rem',
                      borderRadius: '50%',
                      background: 'var(--bg-glass)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      display: 'flex'
                    }}
                    title="View GitHub Repository"
                  >
                    <Github size={17} />
                  </a>
                  <button
                    onClick={() => setSelectedProject(project)}
                    style={{
                      padding: '0.45rem',
                      borderRadius: '50%',
                      background: 'var(--accent-gradient)',
                      color: '#ffffff',
                      display: 'flex',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                    title="Live Demo / View"
                  >
                    <ExternalLink size={17} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Project Modal Component */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
};

export default Projects;
