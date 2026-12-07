import React, { useState } from 'react';
import { ExternalLink, Mic, Users, Newspaper, Check, ArrowUpRight } from 'lucide-react';
import { IMPACT, HASTHAVANI } from '../constants';
import { ImpactItem } from '../types';
import PageHeader from '../components/PageHeader';
import { optimizedImage } from '../utils/image';
import { linkLabel } from '../utils/links';

const LONG_TEXT = 240;

const ExpandableText: React.FC<{ text: string; id: string }> = ({ text, id }) => {
  const [open, setOpen] = useState(false);
  if (text.length <= LONG_TEXT) return <p className="text-muted leading-relaxed">{text}</p>;
  return (
    <div>
      <p id={id} className="text-muted leading-relaxed">
        {open ? text : `${text.slice(0, text.lastIndexOf(' ', LONG_TEXT))}…`}
      </p>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
        className="mt-2 text-sm font-medium text-gold hover:text-silk transition-colors"
      >
        {open ? 'Show less' : 'Read more'}
      </button>
    </div>
  );
};

const TYPE_META: Record<ImpactItem['type'], { label: string; icon: typeof Mic }> = {
  Speaking: { label: 'Talk or workshop', icon: Mic },
  Leadership: { label: 'Leadership', icon: Users },
  Media: { label: 'Feature', icon: Newspaper },
};

const Impact: React.FC = () => {
  const media = IMPACT.filter((i) => i.type === 'Media');
  const leadership = IMPACT.filter((i) => i.type !== 'Media');

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 md:pt-40 pb-12">
      <PageHeader
        title="Impact and outreach"
        intro="Beyond code, I try to inspire others through leadership, public speaking and community engagement."
      />

      {/* Talks and leadership */}
      <section aria-labelledby="talks-heading" className="mb-20 md:mb-28">
        <h2 id="talks-heading" className="font-display font-extrabold text-2xl md:text-3xl text-silk mb-8">
          Talks, workshops and leadership
        </h2>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadership.map((item) => {
            const { label, icon: Icon } = TYPE_META[item.type];
            return (
              <li key={item.id} className="surface rounded-lg p-6 flex flex-col">
                <p className="flex items-center gap-2 text-sm font-medium text-trace mb-3">
                  <Icon size={16} aria-hidden="true" /> {label}
                </p>
                <h3 className="text-lg font-semibold text-silk mb-1">{item.title}</h3>
                <p className="text-sm text-dim mb-4">{item.context}</p>
                {item.description && <ExpandableText text={item.description} id={`desc-${item.id}`} />}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-silk transition-colors"
                  >
                    {linkLabel(item.link)} <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Media */}
      <section aria-labelledby="media-heading" className="mb-20 md:mb-28">
        <h2 id="media-heading" className="font-display font-extrabold text-2xl md:text-3xl text-silk mb-8">
          Featured in
        </h2>
        <ul className="border-t border-line">
          {media.map((item) => (
            <li key={item.id}>
              <a
                href={item.link || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid md:grid-cols-[16rem_1fr_auto] gap-1 md:gap-8 py-6 border-b border-line"
              >
                <span className="text-sm font-medium text-trace">{item.context}</span>
                <span>
                  <span className="block text-lg font-semibold text-silk group-hover:text-gold transition-colors">
                    {item.title}
                  </span>
                  {item.description && <span className="block text-muted mt-1">{item.description}</span>}
                </span>
                <ArrowUpRight size={20} className="hidden md:block text-dim group-hover:text-gold transition-colors" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Hasthavani case study */}
      <section aria-labelledby="hasthavani-heading" className="border-t border-line pt-20 md:pt-28">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-start mb-20">
          <div>
            <p className="text-trace font-medium mb-3">Case study</p>
            <h2 id="hasthavani-heading" className="font-display font-extrabold text-4xl md:text-6xl text-silk mb-5">
              {HASTHAVANI.title}
            </h2>
            <p className="text-xl md:text-2xl text-silk leading-snug mb-6 max-w-prose">{HASTHAVANI.tagline}</p>
            <p className="text-lg text-muted leading-relaxed mb-8 max-w-prose">{HASTHAVANI.intro}</p>
            <ul className="space-y-3 mb-8">
              {HASTHAVANI.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-silk">
                  <Check size={20} className="text-gold mt-0.5 shrink-0" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <blockquote className="border-l-2 border-gold pl-5 text-lg italic text-silk max-w-prose">
              “{HASTHAVANI.quote}”
            </blockquote>
          </div>
          <div className="surface rounded-lg overflow-hidden aspect-[3/4] max-h-[640px] w-full">
            <img
              src={optimizedImage(HASTHAVANI.heroImage, 900)}
              alt="Hasthavani sign-language translator glove"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Key facts */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-lg overflow-hidden mb-20">
          {HASTHAVANI.stats.map((stat) => (
            <div key={stat.label} className="bg-ink p-5 md:p-6">
              <dt className="text-sm text-muted mb-1">{stat.label}</dt>
              <dd className="font-display font-bold text-lg md:text-xl text-silk">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {/* Story */}
        <div className="grid md:grid-cols-[13rem_1fr] gap-6 md:gap-12 mb-20">
          <h3 className="font-display font-extrabold text-2xl text-silk">Our story</h3>
          <div className="space-y-5 text-lg text-muted leading-relaxed max-w-prose">
            {HASTHAVANI.story.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="grid md:grid-cols-[13rem_1fr] gap-6 md:gap-12 mb-20">
          <h3 className="font-display font-extrabold text-2xl text-silk">The team</h3>
          <ul className="grid sm:grid-cols-2 gap-6">
            {HASTHAVANI.team.map((member) => (
              <li key={member.name} className="surface rounded-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                  {member.image && (
                    <img
                      src={optimizedImage(member.image, 160)}
                      alt={member.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-16 rounded-md object-cover"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-lg text-silk">{member.name}</p>
                    <p className="text-sm text-trace">{member.role}</p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">{member.bio}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Partners */}
        <div className="grid md:grid-cols-[13rem_1fr] gap-6 md:gap-12 mb-20">
          <h3 className="font-display font-extrabold text-2xl text-silk">Recognized and supported by</h3>
          <ul className="flex flex-wrap gap-2 self-start">
            {HASTHAVANI.partners.map((partner) => (
              <li key={partner} className="px-4 py-2 rounded-md border border-line text-silk">
                {partner}
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {HASTHAVANI.testimonials.map((t) => (
            <figure key={t.author} className="surface rounded-lg p-7">
              <blockquote className="text-lg text-silk leading-relaxed mb-6">“{t.text}”</blockquote>
              <figcaption>
                <p className="font-semibold text-silk">{t.author}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Coverage links */}
        <div className="grid md:grid-cols-[13rem_1fr] gap-6 md:gap-12">
          <h3 className="font-display font-extrabold text-2xl text-silk">Posts and coverage</h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 border-t border-line">
            {HASTHAVANI.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 border-b border-line text-silk hover:text-gold transition-colors"
                >
                  {link.title}
                  <ArrowUpRight size={16} className="text-dim group-hover:text-gold shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Impact;
