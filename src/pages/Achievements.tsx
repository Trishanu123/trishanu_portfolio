import React from 'react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../constants';
import { ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { linkLabel, splitResult } from '../utils/links';

const Achievements: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 md:pt-40 pb-12">
      <PageHeader
        title="Awards and certifications"
        intro="Results from hackathons and startup pitch competitions, plus courses and certifications."
      />

      <section aria-labelledby="competitions-heading" className="mb-20">
        <h2 id="competitions-heading" className="font-display font-extrabold text-2xl md:text-3xl text-silk mb-8">
          Competitions
        </h2>
        <ul className="grid md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((a) => {
            const { headline, detail } = splitResult(a.result);
            return (
              <li key={a.id} className="surface rounded-lg p-6 md:p-7 flex flex-col">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                  <p className="font-display font-extrabold text-xl md:text-2xl text-gold">{headline}</p>
                  {detail && <p className="text-sm font-medium text-trace">{detail}</p>}
                </div>
                <h3 className="text-lg font-semibold text-silk">{a.title}</h3>
                <p className="text-muted mb-4">{a.event}</p>
                {a.description && <p className="text-muted leading-relaxed mb-5">{a.description}</p>}
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-silk transition-colors"
                  >
                    {linkLabel(a.link)} <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="certs-heading">
        <h2 id="certs-heading" className="font-display font-extrabold text-2xl md:text-3xl text-silk mb-8">
          Certifications
        </h2>
        <ul className="border-t border-line">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.name} className="grid md:grid-cols-[1fr_auto] gap-2 md:gap-8 py-6 border-b border-line">
              <div>
                <h3 className="text-lg font-semibold text-silk">{cert.name}</h3>
                <p className="text-muted">
                  {cert.issuer}, {cert.year}
                </p>
                {cert.description && <p className="text-muted mt-2">{cert.description}</p>}
              </div>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-silk transition-colors"
                >
                  {linkLabel(cert.link)} <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Achievements;
