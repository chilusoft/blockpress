import { Link } from 'react-router-dom';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export const SectionHeading = ({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) => (
  <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    {eyebrow && (
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">{eyebrow}</p>
    )}
    <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">{title}</h2>
    {description && <p className="mt-3 text-base leading-relaxed text-navy-700/80">{description}</p>}
  </div>
);

type CtaPanelProps = {
  title: string;
  description?: string;
  primaryTo?: string;
  primaryLabel?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
};

export const CtaPanel = ({
  title,
  description,
  primaryTo = '/contact',
  primaryLabel = 'Get started',
  secondaryTo,
  secondaryLabel,
}: CtaPanelProps) => (
  <section className="rounded-2xl border border-navy-900/10 bg-navy-900 px-6 py-10 text-white sm:px-10">
    <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
    {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">{description}</p>}
    <div className="mt-6 flex flex-wrap gap-3">
      <Link to={primaryTo} className="rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-gold-light">
        {primaryLabel}
      </Link>
      {secondaryTo && secondaryLabel && (
        <Link to={secondaryTo} className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
          {secondaryLabel}
        </Link>
      )}
    </div>
  </section>
);
