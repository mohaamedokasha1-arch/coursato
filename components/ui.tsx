import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn, levelColor, levelLabel } from '@/lib/utils';

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'royal' | 'mint' | 'sun' | 'coral' | 'grape' | 'sky' | 'navy'; className?: string }) {
  const tones = {
    neutral: 'bg-ink-100 text-ink-700',
    royal: 'bg-royal-100 text-royal-700',
    mint: 'bg-mint-100 text-mint-800',
    sun: 'bg-sun-100 text-sun-800',
    coral: 'bg-coral-100 text-coral-700',
    grape: 'bg-grape-100 text-grape-800',
    sky: 'bg-sky-100 text-sky-800',
    navy: 'bg-navy-900 text-white',
  };
  return <span className={cn('badge', tones[tone], className)}>{children}</span>;
}

export function LevelChip({ level, locale = 'en' }: { level: string; locale?: 'en' | 'ar' }) {
  return <span className={cn('badge ring-1 ring-inset ring-black/5', levelColor(level))}>{levelLabel(level, locale)}</span>;
}

export function ProgressBar({ value, className, tone = 'royal', label }: { value: number; className?: string; tone?: 'royal' | 'mint' | 'sun' | 'coral' | 'grape'; label?: string }) {
  const tones = { royal: 'bg-royal-500', mint: 'bg-mint-500', sun: 'bg-sun-400', coral: 'bg-coral-500', grape: 'bg-grape-500' };
  return (
    <div className={cn('h-2.5 w-full overflow-hidden rounded-full bg-ink-100', className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? 'Progress'}>
      <div className={cn('h-full rounded-full transition-all duration-500', tones[tone])} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-[15px] leading-7 text-ink-600 sm:text-base">{text}</p>}
      {children}
    </div>
  );
}

export function Stat({ value, label, hint, tone = 'navy' }: { value: ReactNode; label: string; hint?: string; tone?: string }) {
  return (
    <div className="rounded-2xl border border-ink-200/70 bg-white p-4">
      <p className={cn('font-display text-2xl font-extrabold', tone === 'royal' ? 'text-royal-600' : 'text-navy-900')}>{value}</p>
      <p className="mt-0.5 text-sm font-semibold text-ink-700">{label}</p>
      {hint && <p className="mt-1 text-xs text-ink-400">{hint}</p>}
    </div>
  );
}

/**
 * `as` exists because several pages use EmptyState as the whole page body
 * ("Sign in to see your words", "No words yet"). Rendering a <p> there left
 * those pages with no <h1> at all — a heading structure and SEO problem.
 */
export function EmptyState({ icon, title, text, action, as: Heading = 'p' }: { icon?: ReactNode; title: string; text?: string; action?: ReactNode; as?: 'p' | 'h1' | 'h2' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-300 bg-ink-50/50 px-6 py-14 text-center">
      {icon && <div className="mb-3 text-3xl">{icon}</div>}
      <Heading className="font-display text-base font-bold text-navy-900">{title}</Heading>
      {text && <p className="mt-1 max-w-sm text-sm text-ink-500">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink-500">
        {items.map((it, i) => (
          <li key={`${it.label}-${i}`} className="flex items-center gap-1.5">
            {it.href ? (
              <Link href={it.href} className="hover:text-royal-600">
                {it.label}
              </Link>
            ) : (
              <span className="text-navy-800">{it.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden className="text-ink-300">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  text,
  children,
  tone = 'light',
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  children?: ReactNode;
  tone?: 'light' | 'navy' | 'soft';
}) {
  return (
    <header
      className={cn(
        'border-b',
        tone === 'navy' ? 'border-navy-800 bg-navy-950 text-white' : tone === 'soft' ? 'border-ink-200/70 bg-ink-50' : 'border-ink-200/70 bg-white',
      )}
    >
      <div className="container-x py-10 sm:py-14">
        {eyebrow && <p className={cn('eyebrow', tone === 'navy' && 'text-sun-300')}>{eyebrow}</p>}
        <h1 className={cn('mt-2 max-w-3xl text-3xl font-extrabold sm:text-[40px] sm:leading-[1.1]', tone === 'navy' && 'text-white')}>{title}</h1>
        {text && <p className={cn('mt-4 max-w-2xl text-[15px] leading-7', tone === 'navy' ? 'text-white/70' : 'text-ink-600')}>{text}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}

export function Toast({ message, tone = 'mint' }: { message: string; tone?: 'mint' | 'coral' }) {
  return (
    <div className={cn('fixed bottom-24 start-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lift rtl:translate-x-1/2', tone === 'mint' ? 'bg-mint-600' : 'bg-coral-600')} role="status">
      {message}
    </div>
  );
}
