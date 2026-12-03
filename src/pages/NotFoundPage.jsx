import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { GlassCard } from '../components/common/GlassCard';

export function NotFoundPage() {
  return (
    <section className="page-section">
      <PageMeta title="Page Not Found" />
      <div className="container">
        <GlassCard style={{ padding: '2.5rem', maxWidth: '560px', margin: '2rem auto', textAlign: 'center' }}>
          <p className="eyebrow-pill" style={{ marginBottom: '1rem' }}>
            404
          </p>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Page Not Found</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            The route you visited does not exist. Let&apos;s take you back to the home page.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </GlassCard>
      </div>
    </section>
  );
}
