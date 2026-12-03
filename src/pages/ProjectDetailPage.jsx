import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { ProjectDetailContent } from './ProjectsPage';
import { PROJECTS_DATA } from '../data/portfolioData';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="page-section">
        <PageMeta title="Project Not Found" />
        <div className="container">
          <h1>Project Not Found</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 1.5rem' }}>
            The requested project could not be found.
          </p>
          <Link to="/projects" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <PageMeta title={project.shortTitle} description={project.summary} />
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <Link to="/projects" className="btn btn-glass">
            <ArrowLeft size={16} /> All Projects
          </Link>
        </div>
        <ProjectDetailContent project={project} />
      </div>
    </section>
  );
}
