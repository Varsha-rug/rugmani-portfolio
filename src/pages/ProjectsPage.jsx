import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  ShoppingBag,
  Workflow,
  ArrowUpRight,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { PageHeader } from '../components/common/PageHeader';
import { GlassCard } from '../components/common/GlassCard';
import { PROJECTS_DATA } from '../data/portfolioData';

function ProjectThumbnail({ variant, category }) {
  const iconMap = {
    academic: GraduationCap,
    commerce: ShoppingBag,
    workflow: Workflow,
  };
  const Icon = iconMap[variant] || Workflow;

  const classMap = {
    academic: 'project-thumbnail--academic',
    commerce: 'project-thumbnail--commerce',
    workflow: 'project-thumbnail--workflow',
  };

  return (
    <div className={`project-thumbnail ${classMap[variant] || 'project-thumbnail--workflow'}`}>
      <span className="project-thumb-badge">{category}</span>
      <div className="project-thumb-visual">
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(10, 14, 28, 0.78)',
            border: '1px solid rgba(168, 85, 247, 0.42)',
            color: variant === 'workflow' ? '#7dd3fc' : '#c4b5fd',
          }}
        >
          <Icon size={28} />
        </div>

        <svg width="148" height="68" viewBox="0 0 148 68" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="8"
            width="42"
            height="20"
            rx="6"
            fill="rgba(15, 23, 42, 0.8)"
            stroke="rgba(168, 85, 247, 0.5)"
          />
          <rect
            x="54"
            y="24"
            width="42"
            height="20"
            rx="6"
            fill="rgba(15, 23, 42, 0.8)"
            stroke="rgba(56, 189, 248, 0.55)"
          />
          <rect
            x="104"
            y="40"
            width="40"
            height="20"
            rx="6"
            fill="rgba(15, 23, 42, 0.8)"
            stroke="rgba(168, 85, 247, 0.5)"
          />
          <path d="M46 18H50V34H54" stroke="#7dd3fc" strokeWidth="1.5" />
          <path d="M96 34H100V50H104" stroke="#c084fc" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}

export function ProjectDetailContent({ project }) {
  return (
    <GlassCard className="project-detail-panel">
      <div className="project-detail-header">
        <div>
          <span className="eyebrow-pill" style={{ marginBottom: '0.75rem' }}>
            {project.category}
          </span>
          <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)', maxWidth: '820px' }}>
            {project.title}
          </h2>
        </div>

        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="project-detail-grid">
        <div className="detail-block">
          <h3>
            <FileText size={18} color="#38bdf8" /> Overview
          </h3>
          <p>{project.summary}</p>
          {project.note && (
            <p style={{ marginTop: '0.75rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {project.note}
            </p>
          )}
        </div>

        <div className="detail-block">
          <h3>
            <CheckCircle2 size={18} color="#a855f7" /> Key Focus &amp; Functionality
          </h3>
          <ul>
            {project.focusPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </GlassCard>
  );
}

export function ProjectsPage() {
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id);
  const activeProject = PROJECTS_DATA.find((p) => p.id === activeId) || PROJECTS_DATA[0];

  return (
    <section className="page-section">
      <PageMeta
        title="Projects"
        description="Academic, personal, and internship projects by Rugmani RP: Ph.D. Online Exam Conduction System, WedRent, and Employee Leave Management System."
      />

      <div className="container">
        <PageHeader
          eyebrow="Selected Work"
          title="Projects"
          description="A collection of academic and practical projects I have worked on."
        />

        <div className="projects-grid projects-grid--three">
          {PROJECTS_DATA.map((project, index) => {
            const isSelected = project.id === activeId;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <GlassCard
                  interactive
                  className="project-card"
                  style={{
                    height: '100%',
                    borderColor: isSelected ? 'rgba(168, 85, 247, 0.55)' : undefined,
                  }}
                >
                  <ProjectThumbnail variant={project.thumbnailVariant} category={project.category} />

                  <div className="project-card-body">
                    <h2>{project.title}</h2>
                    <p>{project.summary}</p>

                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className={`btn ${isSelected ? 'btn-primary' : 'btn-glass'}`}
                        onClick={() => setActiveId(project.id)}
                      >
                        {isSelected ? 'Viewing Details Below' : 'View Details'}
                      </button>

                      <Link to={`/projects/${project.slug}`} className="btn btn-outline">
                        Open Page <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </GlassCard>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <ProjectDetailContent project={activeProject} />
        </motion.div>
      </div>
    </section>
  );
}
