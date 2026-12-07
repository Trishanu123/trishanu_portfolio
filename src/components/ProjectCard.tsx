import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { Project } from '../types';
import { optimizedImage } from '../utils/image';
import { linkLabel } from '../utils/links';

interface Props {
  project: Project;
  /** Show every tech tag instead of the first few. */
  showAllTech?: boolean;
}

const ProjectCard: React.FC<Props> = ({ project, showAllTech = false }) => {
  const tech = showAllTech ? project.tech : project.tech.slice(0, 4);

  return (
    <article className="group surface rounded-lg overflow-hidden flex flex-col h-full hover:border-gold/50 transition-colors">
      <div className="relative aspect-[16/10] bg-ink overflow-hidden border-b border-line">
        <img
          src={optimizedImage(project.image, 800)}
          alt={project.title}
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <p className="text-sm font-medium text-trace mb-2">{project.category}</p>
        <h3 className="font-display font-bold text-xl text-silk mb-3">{project.title}</h3>
        <p className="text-muted leading-relaxed mb-5 flex-grow">{project.description}</p>

        <ul className="flex flex-wrap gap-1.5 mb-6" aria-label="Technologies">
          {tech.map((t) => (
            <li key={t} className="text-xs text-muted px-2 py-1 rounded border border-line">
              {t}
            </li>
          ))}
        </ul>

        {(project.github || project.link) && (
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-line text-sm font-medium">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold hover:text-silk transition-colors"
              >
                <Github size={16} aria-hidden="true" /> View code
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold hover:text-silk transition-colors"
              >
                <ExternalLink size={16} aria-hidden="true" /> {linkLabel(project.link)}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
