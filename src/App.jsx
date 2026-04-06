import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Rocket, Heart, ChevronRight } from 'lucide-react';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-container">
      {/* Background Spotlight */}
      <div 
        className="spotlight"
        style={{
          background: `radial-gradient(circle 600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.15), transparent 80%)`
        }}
      />

      <nav className="navbar">
        <div className="nav-content">
          <span className="logo">S.G</span>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <section id="hero" className="hero">
          <div className="badge">Software Developer & Designer</div>
          <h1 className="hero-title">Sowmigha K.A</h1>
          <p className="hero-subtitle">
            Crafting high-performance digital experiences with a focus on modern aesthetics, 
            clean code, and user-centric design.
          </p>
          <div className="cta-group">
            <button className="btn btn-primary">
              Get in Touch <Mail size={18} />
            </button>
            <button className="btn btn-secondary">
              View Work <ChevronRight size={18} />
            </button>
          </div>
        </section>

        <section id="projects" className="projects-grid">
          {[
            { 
              title: "AI Portfolio Engine", 
              tags: ["React", "Go", "Redis"], 
              desc: "High-performance portfolio engine with real-time analytics and dynamic content management." 
            },
            { 
              title: "Lumina Dashboard", 
              tags: ["Next.js", "Three.js", "D3.js"], 
              desc: "Interactive data visualization dashboard with immersive 3D elements and real-time updates." 
            }
          ].map((project, i) => (
            <div key={i} className="project-card">
              <div className="project-icon">
                <Code2 size={24} />
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="tag-group">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="social-links">
            <div className="social-icon"><Github size={20} /></div>
            <div className="social-icon"><Linkedin size={20} /></div>
            <div className="social-icon"><Mail size={20} /></div>
          </div>
          <div className="footer-credit">
            Made with <Heart size={14} style={{ color: '#ef4444' }} /> by Sowmigha
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
