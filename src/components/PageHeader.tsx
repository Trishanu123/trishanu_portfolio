import React from 'react';

interface Props {
  title: string;
  intro: React.ReactNode;
  children?: React.ReactNode;
}

/** Consistent, left-aligned header used at the top of every inner page. */
const PageHeader: React.FC<Props> = ({ title, intro, children }) => (
  <header className="mb-14 md:mb-20 border-b border-line pb-10">
    <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-silk mb-5">
      {title}
    </h1>
    <p className="text-lg md:text-xl text-muted max-w-prose leading-relaxed">{intro}</p>
    {children}
  </header>
);

export default PageHeader;
