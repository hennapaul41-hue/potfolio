import React, { useState } from 'react';
import { Cpu, Code, Database, Brain, Terminal, FileSpreadsheet, Layers, Users, Zap, CheckCircle, Lightbulb, MessageSquare } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const technicalSkills = [
    { name: 'Python', level: 90, icon: <Terminal size={20} color="#3b82f6" />, category: 'technical', desc: 'Core programming, script automation & data manipulation' },
    { name: 'Java', level: 80, icon: <Code size={20} color="#f59e0b" />, category: 'technical', desc: 'Object-Oriented Programming & application logic' },
    { name: 'HTML & CSS', level: 92, icon: <Code size={20} color="#ec4899" />, category: 'technical', desc: 'Semantic web structure, styling & responsive layouts' },
    { name: 'MS Excel', level: 85, icon: <FileSpreadsheet size={20} color="#10b981" />, category: 'technical', desc: 'Advanced formulas, data modeling & reporting' },
    { name: 'Jupyter Notebook', level: 88, icon: <Database size={20} color="#f97316" />, category: 'technical', desc: 'Interactive data analysis & exploratory computing' },
    { name: 'Data Structures', level: 85, icon: <Layers size={20} color="#8b5cf6" />, category: 'technical', desc: 'Arrays, Linked Lists, Trees, Stacks & Queue concepts' },
    { name: 'Object-Oriented Programming (OOP)', level: 88, icon: <Cpu size={20} color="#06b6d4" />, category: 'technical', desc: 'Encapsulation, Inheritance, Polymorphism & Abstraction' },
    { name: 'Data Handling', level: 86, icon: <Database size={20} color="#3b82f6" />, category: 'technical', desc: 'Data cleaning, formatting & tabular extraction' },
    { name: 'Basic Artificial Intelligence', level: 82, icon: <Brain size={20} color="#a855f7" />, category: 'technical', desc: 'AI search algorithms, prompt engineering & logic models' },
    { name: 'Machine Learning Fundamentals', level: 78, icon: <Zap size={20} color="#6366f1" />, category: 'technical', desc: 'Supervised learning concepts, linear regression & classification' },
  ];

  const softSkills = [
    { name: 'Problem Solving', level: 92, icon: <Lightbulb size={20} color="#f59e0b" />, category: 'soft', desc: 'Analytical thinking and breaking complex issues into logical steps' },
    { name: 'Decision Making', level: 85, icon: <Zap size={20} color="#10b981" />, category: 'soft', desc: 'Evaluating trade-offs and selecting effective technical strategies' },
    { name: 'Communication', level: 90, icon: <MessageSquare size={20} color="#3b82f6" />, category: 'soft', desc: 'Articulating technical ideas clearly to peers and stakeholders' },
    { name: 'Teamwork', level: 94, icon: <Users size={20} color="#8b5cf6" />, category: 'soft', desc: 'Collaborative mindset, active listening and team synergy' },
    { name: 'Quick Learning', level: 95, icon: <CheckCircle size={20} color="#ec4899" />, category: 'soft', desc: 'Rapidly mastering new frameworks, languages, and tools' },
  ];

  const allSkills = [...technicalSkills, ...softSkills];

  const filteredSkills = activeTab === 'all'
    ? allSkills
    : activeTab === 'technical'
    ? technicalSkills
    : softSkills;

  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={16} />
            <span>Capabilities & Expertise</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-description">
            A comprehensive overview of my technical toolkit, programming languages, core concepts, and soft skills.
          </p>
        </div>

        {/* Tab Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'All Capabilities' },
            { id: 'technical', label: 'Technical Skills' },
            { id: 'soft', label: 'Soft Skills' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.65rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.925rem',
                border: activeTab === tab.id ? '1px solid var(--accent-purple)' : '1px solid var(--border-color)',
                background: activeTab === tab.id ? 'var(--accent-gradient)' : 'var(--bg-glass)',
                color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: activeTab === tab.id ? 'var(--blue-purple-glow)' : 'none',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name + index}
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'var(--bg-glass)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {skill.icon}
                  </div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--radius-full)',
                    background: skill.category === 'technical' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(139, 92, 246, 0.15)',
                    color: skill.category === 'technical' ? 'var(--accent-blue-light)' : 'var(--accent-purple-light)',
                    textTransform: 'uppercase'
                  }}>
                    {skill.category}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--text-primary)' }}>
                  {skill.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {skill.desc}
                </p>
              </div>

              {/* Progress Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  <span>Proficiency</span>
                  <span>{skill.level}%</span>
                </div>
                <div style={{
                  width: '100%',
                  height: '6px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(99, 102, 241, 0.15)',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    background: 'var(--accent-gradient)',
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 1s ease-in-out'
                  }}></div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
