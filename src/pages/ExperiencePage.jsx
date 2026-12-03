import { motion } from 'framer-motion';
import { Calendar, Building2 } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { PageHeader } from '../components/common/PageHeader';
import { GlassCard } from '../components/common/GlassCard';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export function ExperiencePage() {
  return (
    <section className="page-section">
      <PageMeta
        title="Internship"
        description="Internship experience of Rugmani RP at KONE Elevator India Pvt. Ltd. – ITEC and Sysveda Information Tech Pvt. Ltd."
      />

      <div className="container">
        <PageHeader
          eyebrow="Internship Timeline"
          title="Industry"
          highlight="Experience"
          description="My internship experiences provided opportunities to learn about business applications, workflow automation, databases, and practical technology environments."
        />

        <div className="timeline">
          {EXPERIENCE_DATA.map((item, index) => (
            <motion.article
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
            >
              <div className="timeline-node" aria-hidden="true" />
              <GlassCard interactive className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.35rem' }}>
                      <Building2 size={18} color="#38bdf8" />
                      <h2>{item.company}</h2>
                    </div>
                    <p className="timeline-role">{item.role}</p>
                  </div>

                  <span className="timeline-period">
                    <Calendar size={14} aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <ul className="timeline-list">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="tag-row">
                  {item.focusAreas.map((area) => (
                    <span key={area} className="tag-chip">
                      {area}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
