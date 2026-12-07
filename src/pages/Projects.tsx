import React, { useMemo, useState } from 'react';
import { PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';
import PageHeader from '../components/PageHeader';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    PROJECTS.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return [['All', PROJECTS.length] as const, ...Array.from(counts.entries())];
  }, []);

  const filteredProjects = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 md:pt-40 pb-12">
      <PageHeader
        title="Projects"
        intro={`${PROJECTS.length} builds spanning AI, robotics, IoT and embedded hardware, from funded assistive devices to hackathon builds and hobby electronics.`}
      />

      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 mb-12">
        {categories.map(([cat, count]) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={active}
              className={`px-3.5 py-2 rounded-md text-sm font-medium border transition-colors ${
                active
                  ? 'bg-gold border-gold text-ink'
                  : 'border-line text-muted hover:border-gold/60 hover:text-silk'
              }`}
            >
              {cat} <span className={active ? 'text-ink/70' : 'text-dim'}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} showAllTech />
        ))}
      </div>
    </div>
  );
};

export default Projects;
