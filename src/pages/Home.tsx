import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Trophy } from 'lucide-react';
import {
  PERSONAL_DETAILS,
  PROJECTS,
  SKILLS,
  FUN_FACT,
  ACHIEVEMENTS,
  EDUCATION,
} from '../constants';
import { optimizedImage } from '../utils/image';
import { linkLabel, splitResult } from '../utils/links';

// The three assistive-tech projects that best explain the work, in story order.
const SPOTLIGHT = [
  { id: 'hasthavani', award: undefined, more: { to: '/impact', label: 'Read the Hasthavani story' } },
  { id: 'memoriq', award: 'memoriq-stanley' },
  { id: 'smart-cane', award: 'makecu-win' },
] as const;

const SKILL_ORDER = [
  'AI/ML',
  'Embedded Systems',
  'Languages',
  'Product Development',
  'Web Development',
  'Tools',
];

const Home: React.FC = () => {
  const spotlight = SPOTLIGHT.map((s) => ({
    ...s,
    project: PROJECTS.find((p) => p.id === s.id)!,
    achievement: s.award ? ACHIEVEMENTS.find((a) => a.id === s.award) : undefined,
  })).filter((s) => s.project);

  const recentResults = ACHIEVEMENTS.slice(0, 4);
  const university = EDUCATION[0];

  const skillsByCategory = SKILL_ORDER.map((category) => ({
    category,
    names: Array.from(new Set(SKILLS.filter((s) => s.category === category).map((s) => s.name))),
  })).filter((g) => g.names.length > 0);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 board-grid [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-6 pt-32 md:pt-40 pb-20 md:pb-28 grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-2 md:order-1"
          >
            <h1 className="text-lg md:text-xl font-semibold text-gold mb-5">
              {PERSONAL_DETAILS.name}
            </h1>
            <p className="font-display font-extrabold text-silk text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl lg:text-[4.25rem] mb-8 max-w-[18ch]">
              I build AI hardware that helps people communicate, remember and find their way.
            </p>
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-prose mb-10">
              Computer Science student at the University at Buffalo, based in {PERSONAL_DETAILS.location}.
              I work across machine learning, embedded systems and rapid prototyping, and I've turned that
              into wearables, assistive devices and award-winning hackathon builds.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/projects"
                className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-md bg-gold text-ink font-semibold hover:bg-silk transition-colors"
              >
                See my projects <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex justify-center items-center px-6 py-3.5 rounded-md border border-line text-silk font-semibold hover:border-gold hover:text-gold transition-colors"
              >
                Contact me
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="order-1 md:order-2 justify-self-start md:justify-self-end"
          >
            <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-72 md:h-72 lg:w-80 lg:h-80">
              {/* Gold "pads" at the corners, like a component footprint. */}
              <span aria-hidden="true" className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-gold" />
              <span aria-hidden="true" className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-gold" />
              <span aria-hidden="true" className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-gold" />
              <span aria-hidden="true" className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-gold" />
              <img
                src={optimizedImage(PERSONAL_DETAILS.profileImage, 640)}
                alt={`Portrait of ${PERSONAL_DETAILS.name}`}
                width={320}
                height={320}
                fetchPriority="high"
                className="w-full h-full object-cover rounded-md bg-board"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Spotlight projects */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28" aria-labelledby="spotlight-heading">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <div>
            <h2 id="spotlight-heading" className="font-display font-extrabold text-3xl md:text-4xl text-silk mb-3">
              Selected work
            </h2>
            <p className="text-muted text-lg max-w-prose">
              Three devices built to make everyday life more accessible.
            </p>
          </div>
          <Link to="/projects" className="inline-flex items-center gap-2 text-gold font-medium hover:text-silk transition-colors">
            All {PROJECTS.length} projects <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-16 md:space-y-24">
          {spotlight.map(({ project, achievement, ...s }, i) => (
            <article
              key={project.id}
              className="grid md:grid-cols-2 gap-8 md:gap-14 items-center"
            >
              <div className={`surface rounded-lg overflow-hidden aspect-[4/3] md:aspect-[5/4] ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={optimizedImage(project.image, 960)}
                  alt={project.title}
                  className="w-full h-full object-cover object-[center_25%]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-trace mb-3">{project.category}</p>
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-silk mb-4">{project.title}</h3>
                <p className="text-muted text-lg leading-relaxed mb-6 max-w-prose">{project.description}</p>
                {achievement && (
                  <p className="inline-flex items-start gap-2 text-silk mb-6">
                    <Trophy size={18} className="text-gold mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="font-semibold">{achievement.result}</span>
                      <span className="text-muted">, {achievement.event}</span>
                    </span>
                  </p>
                )}
                <ul className="flex flex-wrap gap-1.5 mb-6" aria-label="Technologies">
                  {project.tech.map((t) => (
                    <li key={t} className="text-xs text-muted px-2 py-1 rounded border border-line">{t}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
                  {'more' in s && s.more && (
                    <Link to={s.more.to} className="inline-flex items-center gap-2 text-gold hover:text-silk transition-colors">
                      {s.more.label} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gold hover:text-silk transition-colors"
                    >
                      {linkLabel(project.link)} <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recent results */}
      <section className="border-y border-line bg-board/40" aria-labelledby="results-heading">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <h2 id="results-heading" className="font-display font-extrabold text-3xl md:text-4xl text-silk">
              Recent awards
            </h2>
            <Link to="/achievements" className="inline-flex items-center gap-2 text-gold font-medium hover:text-silk transition-colors">
              All {ACHIEVEMENTS.length} awards <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-lg overflow-hidden">
            {recentResults.map((a) => {
              const { headline, detail } = splitResult(a.result);
              return (
                <li key={a.id} className="bg-ink p-6 flex flex-col">
                  <p className="font-display font-extrabold text-2xl text-gold mb-1">{headline}</p>
                  <p className="text-sm text-muted mb-5 min-h-[1.25rem]">{detail}</p>
                  <p className="font-semibold text-silk mb-1">{a.title}</p>
                  <p className="text-sm text-muted">{a.event}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16" aria-labelledby="about-heading">
        <h2 id="about-heading" className="font-display font-extrabold text-3xl md:text-4xl text-silk">
          About me
        </h2>
        <div className="max-w-prose">
          <p className="text-lg text-muted leading-relaxed mb-6">
            I'm deeply passionate about integrating AI with embedded systems for social impact. I have
            experience in research, rapid prototyping and real-world deployment of tech solutions, and I'm
            dedicated to continuous learning and mentoring peers in technology and innovation.
          </p>
          {university && (
            <p className="text-lg text-muted leading-relaxed mb-8">
              Currently: {university.degree}, {university.institution}, {university.year.replace(' - ', '–').replace('(Expected)', '(expected)')}.
            </p>
          )}
          <blockquote className="border-l-2 border-gold pl-5 text-silk text-lg italic mb-8">
            {FUN_FACT}
          </blockquote>
          <Link to="/cv" className="inline-flex items-center gap-2 text-gold font-medium hover:text-silk transition-colors">
            Read my full CV <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-line" aria-labelledby="skills-heading">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <h2 id="skills-heading" className="font-display font-extrabold text-3xl md:text-4xl text-silk mb-12">
            Skills and tools
          </h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
            {skillsByCategory.map(({ category, names }) => (
              <div key={category}>
                <dt className="font-semibold text-silk pb-3 mb-4 border-b border-line">{category}</dt>
                <dd className="text-muted leading-relaxed">{names.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Call to action */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="surface rounded-lg px-6 py-14 md:px-14 md:py-16 grid md:grid-cols-[1.5fr_auto] gap-8 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-silk mb-4">
              Let's build something useful
            </h2>
            <p className="text-lg text-muted leading-relaxed max-w-prose">
              From embedded systems in India to Computer Science at UB, my journey is defined by
              relentless innovation. Whether it's robotics, AI agents or IoT solutions, I'm open to collaborations.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-md bg-gold text-ink font-semibold hover:bg-silk transition-colors"
          >
            Get in touch <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
