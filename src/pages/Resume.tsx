import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS, SKILLS } from '../constants';
import PageHeader from '../components/PageHeader';
import { linkLabel } from '../utils/links';

// Some skills appear under more than one category; list each once here.
const UNIQUE_SKILLS = Array.from(new Set(SKILLS.map((s) => s.name)));

const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <section aria-labelledby={id} className="grid md:grid-cols-[13rem_1fr] gap-6 md:gap-12 py-12 border-b border-line first:pt-0">
    <h2 id={id} className="font-display font-extrabold text-2xl text-silk md:sticky md:top-28 self-start">
      {title}
    </h2>
    <div>{children}</div>
  </section>
);

const Entry: React.FC<{
  title: string;
  org: string;
  when: string;
  link?: string;
  children: React.ReactNode;
}> = ({ title, org, when, link, children }) => (
  <article className="mb-10 last:mb-0">
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
      <h3 className="text-lg font-semibold text-silk">{title}</h3>
      <p className="text-sm text-dim tabular-nums shrink-0">{when}</p>
    </div>
    <p className="text-trace font-medium mb-3">{org}</p>
    {children}
    {link && (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-silk transition-colors mt-3"
      >
        {linkLabel(link)} <ExternalLink size={13} aria-hidden="true" />
      </a>
    )}
  </article>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-1.5 text-muted leading-relaxed">
    {items.map((item) => (
      <li key={item} className="pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-1.5 before:rounded-sm before:bg-line">
        {item}
      </li>
    ))}
  </ul>
);

const Resume: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 md:pt-40 pb-12">
      <PageHeader
        title="CV"
        intro="Education, work experience, certifications and technical skills."
      />

      <Section id="cv-experience" title="Experience">
        {EXPERIENCE.map((exp) => (
          <Entry key={exp.id} title={exp.role} org={exp.company} when={exp.duration} link={exp.link}>
            <Bullets items={exp.description} />
          </Entry>
        ))}
      </Section>

      <Section id="cv-education" title="Education">
        {EDUCATION.map((edu) => (
          <Entry key={edu.institution} title={edu.degree} org={edu.institution} when={edu.year} link={edu.link}>
            <Bullets items={edu.details} />
          </Entry>
        ))}
      </Section>

      <Section id="cv-certs" title="Certifications">
        <ul className="space-y-5">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.name}>
              <p className="font-semibold text-silk">{cert.name}</p>
              <p className="text-muted">
                {cert.issuer}, {cert.year}
                {cert.description ? `. ${cert.description}` : ''}
              </p>
            </li>
          ))}
        </ul>
        <Link to="/achievements" className="inline-flex items-center gap-2 text-gold font-medium hover:text-silk transition-colors mt-6">
          See awards and certificate links <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Section>

      <Section id="cv-skills" title="Skills">
        <ul className="flex flex-wrap gap-2">
          {UNIQUE_SKILLS.map((name) => (
            <li key={name} className="px-3 py-1.5 rounded border border-line text-sm text-muted">
              {name}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
};

export default Resume;
