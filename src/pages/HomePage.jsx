import { Component, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Github, Linkedin, Briefcase, Layers, Award } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { GlassCard } from '../components/common/GlassCard';
import { PROFILE } from '../data/profile';

const HeroScene3D = lazy(() =>
  import('../components/three/HeroScene3D').then((mod) => ({ default: mod.HeroScene3D }))
);

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="hero-canvas-card"
          style={{ display: 'grid', placeItems: 'center', padding: '2rem', textAlign: 'center' }}
        >
          <div>
            <p className="eyebrow-pill" style={{ marginBottom: '0.75rem' }}>
              Interactive 3D Canvas
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              WebGL preview is unavailable in this browser environment.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const QUICK_HIGHLIGHTS = [
  {
    to: '/projects',
    title: 'Projects',
    desc: 'Ph.D. Online Exam System, WedRent, and Employee Leave Management System.',
    icon: Layers,
  },
  {
    to: '/internship',
    title: 'Internship Experience',
    desc: 'KONE Elevator India Pvt. Ltd. – ITEC and Sysveda Information Tech Pvt. Ltd.',
    icon: Briefcase,
  },
  {
    to: '/certifications',
    title: 'Certifications & Achievements',
    desc: 'ServiceNow CAD, Foundations of AI Internship, and Gyanith 2025 – GenAI Workshop.',
    icon: Award,
  },
];

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="RUGMANI RP — B.Tech Information Technology Student at Puducherry Technological University. Learning, Exploring & Building with Technology."
      />

      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-profile-chip">
                <img src={PROFILE.photoUrl} alt={PROFILE.photoAlt} className="hero-avatar" />
                <div>
                  <span className="hero-chip-name">RUGMANI RP</span>
                  <span className="hero-chip-role">{PROFILE.role}</span>
                </div>
              </div>

              <h1 className="hero-title">
                Hello, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
              </h1>

              <p className="hero-subtitle">{PROFILE.tagline}</p>

              <p className="hero-description">
                I am a final-year Information Technology student at Puducherry Technological
                University. I enjoy learning new technologies, exploring different areas of
                computing, and working on practical projects. My interests include programming, web
                development, databases, and Artificial Intelligence.
              </p>

              <div className="hero-actions">
                <Link to="/projects" className="btn btn-primary">
                  View Projects <ArrowRight size={17} />
                </Link>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="btn btn-glass"
                >
                  <Download size={17} /> Download Resume
                </a>

                <Link to="/contact" className="btn btn-outline">
                  <Mail size={17} /> Contact Me
                </Link>
              </div>

              <div className="hero-socials">
                <span className="hero-socials-label">Connect:</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <SceneErrorBoundary>
                <Suspense
                  fallback={
                    <div
                      className="hero-canvas-card"
                      style={{ display: 'grid', placeItems: 'center', color: 'var(--text-muted)' }}
                    >
                      Loading 3D Scene...
                    </div>
                  }
                >
                  <HeroScene3D />
                </Suspense>
              </SceneErrorBoundary>
            </motion.div>
          </div>

          <motion.div
            className="home-quick-nav"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {QUICK_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to}>
                  <GlassCard interactive className="quick-nav-card">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                    <Icon size={20} color="#7dd3fc" style={{ flexShrink: 0, marginTop: '2px' }} />
                  </GlassCard>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
