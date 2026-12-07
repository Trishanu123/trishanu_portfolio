/** Human-readable label for an external link, based on where it points. */
export const linkLabel = (url: string): string => {
  if (/youtube\.com|youtu\.be/.test(url)) return 'Watch video';
  if (/linkedin\.com/.test(url)) return 'Read LinkedIn post';
  if (/instagram\.com/.test(url)) return 'View on Instagram';
  if (/github\.com/.test(url)) return 'View code';
  return 'Open link';
};

/** Split a result like "1st Place • $1,000 Prize" into headline + detail. */
export const splitResult = (result: string): { headline: string; detail?: string } => {
  const [headline, ...rest] = result.split('•').map((s) => s.trim());
  return { headline, detail: rest.join(' · ') || undefined };
};
