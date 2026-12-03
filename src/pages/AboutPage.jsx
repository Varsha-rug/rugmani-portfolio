import { motion } from 'framer-motion';
import { GraduationCap, Compass, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { PageHeader } from '../components/common/PageHeader';
import { GlassCard } from '../components/common/GlassCard';
import { ABOUT_DATA } from '../data/portfolioData';
import { PROFILE } from '../data/profile';

export function AboutPage() {
  return (
    <section className="page-section">
      <PageMeta
        title="About"
        description="Learn about Rugmani RP — final-year B.Tech Information Technology student at Puducherry Technological University."
      />

      <div className="container">
        <PageHeader
          eyebrow="About Me"
          title="Engineering"
          highlight="Foundations & Vision"
          description="A little about my education, interests, and learning journey."
        />

        <div className="about-top-grid">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <GlassCard className="about-intro-card">
              <h2>Who I Am</h2>
              {ABOUT_DATA.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div className="education-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.55rem' }}>
                  <GraduationCap size={19} color="#c4b5fd" />
                  <h3>Education</h3>
                </div>
                <p style={{ color: '#f8fafc', fontWeight: 600, marginBottom: '0.25rem' }}>
                  {ABOUT_DATA.education.degree}
                </p>
                <p className="education-meta">
                  {ABOUT_DATA.education.university} • {ABOUT_DATA.education.period}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.55rem', fontWeight: 500 }}>
                  Relevant Coursework:
                </p>
                <div className="tag-row">
                  {ABOUT_DATA.education.coursework.map((course) => (
                    <span key={course} className="tag-chip">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            style={{ display: 'flex', justifyContent: 'flex-end' }}
          >
            <GlassCard className="photo-card">
              <div className="photo-frame">
                <img src={PROFILE.photoUrl} alt={PROFILE.photoAlt} />
              </div>
              <div className="photo-caption">
                <strong>{PROFILE.name}</strong>
                <span>{PROFILE.role}</span>
              </div>
            </GlassCard>
          </motion.aside>
        </div>

        <div className="about-two-col">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
          >
            <GlassCard className="about-list-card">
              <h2>
                <Compass size={20} color="#38bdf8" /> Career Interests
              </h2>
              {ABOUT_DATA.careerInterests.map((item) => (
                <div key={item.title} className="feature-item">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          >
            <GlassCard className="about-list-card">
              <h2>
                <Sparkles size={20} color="#a855f7" /> Personal Strengths
              </h2>
              {ABOUT_DATA.strengths.map((item) => (
                <div key={item.title} className="feature-item">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
