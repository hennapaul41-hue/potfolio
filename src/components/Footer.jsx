import React from 'react';
import { Mail, Heart, ArrowUp } from 'lucide-react';
import { Github, Linkedin, Instagram } from './BrandIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: <Github size={18} />, href: 'https://github.com/hennamarypaul' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/hennamarypaul' },
    { name: 'Instagram', icon: <Instagram size={18} />, href: 'https://instagram.com/henna_mary_paul' },
    { name: 'Email', icon: <Mail size={18} />, href: 'mailto:hennapaul41@gmail.com' }
  ];

  return (
    <footer style={{
      background: 'var(--bg-primary)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 0 2rem 0',
      position: 'relative'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.75rem',
          textAlign: 'center'
        }}>
          
          {/* Footer Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, fontSize: '1.35rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--accent-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 800,
              fontSize: '1rem'
            }}>
              HP
            </div>
            <span>Henna Mary Paul</span>
          </a>

          {/* Quick Nav Links */}
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', listStyle: 'none', justifyContent: 'center' }}>
            {['Home', 'About', 'Skills', 'Projects', 'Education', 'Certificates', 'Contact'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-purple-light)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Media Icons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--accent-gradient)';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--bg-glass)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div style={{ height: '1px', width: '100%', maxWidth: '600px', background: 'var(--border-color)', margin: '0.5rem 0' }}></div>

          {/* Copyright & Made with Love */}
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
            <span>Copyright © 2026 Henna Mary Paul. All Rights Reserved.</span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              Made with <Heart size={14} color="#ef4444" fill="#ef4444" /> by Henna Mary Paul
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
