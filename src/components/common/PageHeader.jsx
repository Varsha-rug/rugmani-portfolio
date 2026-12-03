import { motion } from 'framer-motion';

export function PageHeader({ eyebrow, title, highlight, description }) {
  return (
    <motion.header
      className="page-header"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <span className="eyebrow-pill">
          <span className="eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h1>
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h1>
      {description && <p>{description}</p>}
    </motion.header>
  );
}
