import { motion } from 'framer-motion';
import { Award, Cpu, Wrench } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { PageHeader } from '../components/common/PageHeader';
import { TiltCard } from '../components/common/TiltCard';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

const CERT_ICON_MAP = {
  'servicenow-cad': Award,
  'edunet-ai': Cpu,
  'gyanith-2025': Wrench,
};

export function CertificationsPage() {
  return (
    <section className="page-section">
      <PageMeta
        title="Certifications & Achievements"
        description="Certifications, AI learning programs, and technical workshops by Rugmani RP."
      />

      <div className="container">
        <PageHeader
          eyebrow="Credentials & Participation"
          title="Certifications &"
          highlight="Achievements"
          description="A collection of certifications, learning programs, and technical workshops."
        />

        <div className="cert-grid">
          {CERTIFICATIONS_DATA.map((cert, index) => {
            const Icon = CERT_ICON_MAP[cert.id] || Award;
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <TiltCard className="cert-card" maxTilt={5}>
                  <div className="cert-top">
                    <div className="cert-icon" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <span className="cert-category">{cert.category}</span>
                  </div>

                  <h2>{cert.title}</h2>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-desc">{cert.description}</p>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
