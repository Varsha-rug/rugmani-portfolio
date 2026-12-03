import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Terminal,
  Globe,
  Palette,
  Braces,
  Database,
  Table2,
  GitBranch,
  Laptop,
  Workflow,
  BrainCircuit,
} from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { PageHeader } from '../components/common/PageHeader';
import { TiltCard } from '../components/common/TiltCard';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  Python: Terminal,
  'C++': Code2,
  HTML: Globe,
  CSS: Palette,
  JavaScript: Braces,
  SQL: Database,
  DBMS: Table2,
  'VS Code': Laptop,
  GitHub: GitBranch,
  'Microsoft Power Apps': Workflow,
  MongoDB: Database,
  'Artificial Intelligence': BrainCircuit,
};

export function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section className="page-section">
      <PageMeta
        title="Skills"
        description="Technical skills and learning areas of Rugmani RP across Programming, Web Technologies, Database, Development Tools, and AI."
      />

      <div className="container">
        <PageHeader
          eyebrow="Technical Toolkit"
          title="Skills &"
          highlight="Learning Areas"
          description="An overview of the technologies and concepts I have learned and continue to practise."
        />

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {visibleCategories.map((category, catIndex) => (
          <motion.div
            key={category.id}
            className="skills-category-block"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: catIndex * 0.05 }}
          >
            <div className="skills-category-header">
              <h2>{category.category}</h2>
              <p>{category.description}</p>
            </div>

            <div className="skills-grid">
              {category.items.map((skill) => {
                const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                return (
                  <TiltCard key={skill.name} className="skill-card">
                    <div className="skill-card-top">
                      <div className="skill-icon-wrap" aria-hidden="true">
                        <Icon size={21} />
                      </div>
                      <span className="skill-level-badge">{skill.levelLabel}</span>
                    </div>

                    <h3>{skill.name}</h3>
                    {skill.summary && <p>{skill.summary}</p>}
                  </TiltCard>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
