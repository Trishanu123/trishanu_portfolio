import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Instagram, Youtube, Mail } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

const socials = [
  { name: 'GitHub', icon: Github, url: PERSONAL_DETAILS.socials.github },
  { name: 'LinkedIn', icon: Linkedin, url: PERSONAL_DETAILS.socials.linkedin },
  { name: 'Instagram', icon: Instagram, url: PERSONAL_DETAILS.socials.instagram },
  { name: 'YouTube', icon: Youtube, url: PERSONAL_DETAILS.socials.youtube },
];

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display font-bold text-xl text-silk mb-2">{PERSONAL_DETAILS.name}</p>
          <p className="text-muted max-w-sm leading-relaxed">
            Computer Science at the University at Buffalo. Building AI hardware for accessibility and social impact.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold text-silk mb-3">Pages</p>
          <ul className="grid grid-cols-2 gap-y-2 text-muted">
            {[
              ['Home', '/'],
              ['Projects', '/projects'],
              ['Awards', '/achievements'],
              ['Impact', '/impact'],
              ['CV', '/cv'],
              ['Contact', '/contact'],
            ].map(([name, path]) => (
              <li key={path}>
                <Link to={path} className="hover:text-gold transition-colors">{name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-silk mb-3">Get in touch</p>
          <a
            href={`mailto:${PERSONAL_DETAILS.email}`}
            className="inline-flex items-center gap-2 text-muted hover:text-gold transition-colors mb-4 break-all"
          >
            <Mail size={16} aria-hidden="true" /> {PERSONAL_DETAILS.email}
          </a>
          <div className="flex gap-2">
            {socials.map(({ name, icon: Icon, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="grid place-items-center w-10 h-10 rounded-md border border-line text-muted hover:text-gold hover:border-gold/60 transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="max-w-6xl mx-auto px-6 py-5 text-sm text-dim">
          © {new Date().getFullYear()} {PERSONAL_DETAILS.name}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
