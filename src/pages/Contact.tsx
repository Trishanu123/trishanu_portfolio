import React from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Instagram, Youtube, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';
import PageHeader from '../components/PageHeader';

const Contact: React.FC = () => {
  const phoneDigits = PERSONAL_DETAILS.phone.replace(/[^\d+]/g, '');
  const whatsappNumber = phoneDigits.replace(/\D/g, '');

  const methods = [
    { label: 'Email', value: PERSONAL_DETAILS.email, href: `mailto:${PERSONAL_DETAILS.email}`, icon: Mail },
    { label: 'Phone', value: PERSONAL_DETAILS.phone, href: `tel:${phoneDigits}`, icon: Phone },
    { label: 'WhatsApp', value: PERSONAL_DETAILS.phone, href: `https://wa.me/${whatsappNumber}`, icon: MessageCircle, external: true },
  ];

  const socials = [
    { name: 'GitHub', icon: Github, url: PERSONAL_DETAILS.socials.github, note: 'github.com/Trishanu123' },
    { name: 'LinkedIn', icon: Linkedin, url: PERSONAL_DETAILS.socials.linkedin, note: 'linkedin.com/in/trishanu-roy' },
    { name: 'YouTube', icon: Youtube, url: PERSONAL_DETAILS.socials.youtube, note: '@trishanustech281' },
    { name: 'Instagram', icon: Instagram, url: PERSONAL_DETAILS.socials.instagram, note: '@trishanu_roy' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 md:pt-40 pb-12">
      <PageHeader
        title="Let's connect"
        intro="Interested in collaborating on AI research, robotics projects, or have an innovative idea? I'm always open to new opportunities."
      >
        <p className="flex items-center gap-2 text-muted mt-6">
          <MapPin size={18} className="text-trace" aria-hidden="true" /> {PERSONAL_DETAILS.location}
        </p>
      </PageHeader>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <section aria-labelledby="direct-heading">
          <h2 id="direct-heading" className="font-display font-extrabold text-2xl text-silk mb-6">
            Reach me directly
          </h2>
          <ul className="space-y-3">
            {methods.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group surface rounded-lg p-5 flex items-center gap-4 hover:border-gold/60 transition-colors"
                >
                  <span className="grid place-items-center w-11 h-11 rounded-md bg-gold/10 text-gold shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block text-silk font-medium break-all group-hover:text-gold transition-colors">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="social-heading">
          <h2 id="social-heading" className="font-display font-extrabold text-2xl text-silk mb-6">
            Follow my work
          </h2>
          <ul className="border-t border-line">
            {socials.map(({ name, icon: Icon, url, note }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-5 border-b border-line"
                >
                  <Icon size={22} className="text-muted group-hover:text-gold transition-colors shrink-0" aria-hidden="true" />
                  <span className="flex-grow">
                    <span className="block text-silk font-medium group-hover:text-gold transition-colors">{name}</span>
                    <span className="block text-sm text-muted">{note}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-dim group-hover:text-gold transition-colors" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Contact;
