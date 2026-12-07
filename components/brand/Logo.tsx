import { cn } from '@/lib/utils';

/**
 * COURSENO brand mark.
 * A "gateway" glyph: an open book forming a rising path through a doorway —
 * opportunity through language, in deep navy + royal blue with a sun accent.
 */
export function BrandIcon({ className = 'h-9 w-9', title = 'COURSENO' }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label={title} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="13" fill="url(#cn-g)" />
      <path d="M24 13.5c-3.4-2.1-7.6-2.7-11.4-1.6v21c3.8-1.1 8-.5 11.4 1.6 3.4-2.1 7.6-2.7 11.4-1.6v-21C31.6 10.8 27.4 11.4 24 13.5Z" fill="white" fillOpacity=".95" />
      <path d="M24 14v20.5" stroke="#1e3a63" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 30.5 30.5 20l2.6 1.6L24 36l-9.1-14.4L17.5 20 24 30.5Z" fill="#ffc620" />
      <circle cx="35.5" cy="14" r="2.6" fill="#79ebb6" />
      <defs>
        <linearGradient id="cn-g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1d3fb8" />
          <stop offset="1" stopColor="#142744" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({
  locale = 'en',
  className,
  compact = false,
  invert = false,
}: {
  locale?: 'en' | 'ar';
  className?: string;
  compact?: boolean;
  invert?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandIcon className={compact ? 'h-9 w-9' : 'h-10 w-10'} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[19px] font-extrabold tracking-[-0.02em]',
            invert ? 'text-white' : 'text-navy-900',
            locale === 'ar' && 'font-arabic text-[18px] tracking-normal',
          )}
        >
          {locale === 'ar' ? 'كورسينو' : 'COURSENO'}
        </span>
        {!compact && (
          <span className={cn('mt-1 text-[9.5px] font-bold uppercase tracking-[0.2em]', invert ? 'text-white/60' : 'text-ink-400')}>
            {locale === 'ar' ? 'أكاديمية إنجليزي' : 'English Academy'}
          </span>
        )}
      </span>
    </span>
  );
}

export function KidsLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-sun-300 to-coral-400 shadow-kids ring-4 ring-white/60">
        <svg viewBox="0 0 48 48" className="h-7 w-7" aria-hidden>
          <path d="M24 12c-4-2.7-8.9-3.2-13-1.6v22c4.1-1.6 9-1.1 13 1.6 4-2.7 8.9-3.2 13-1.6v-22C32.9 8.8 28 9.3 24 12Z" fill="#fff" />
          <path d="M24 13v20" stroke="#b75606" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="font-kids text-2xl font-extrabold leading-none text-navy-900">
        COURSENO <span className="text-coral-500">Kids</span>
      </span>
    </span>
  );
}

/** Animated brand loader used on route transitions / suspense */
export function BrandLoader({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="relative">
        <BrandIcon className="h-14 w-14 animate-pop" />
        <span className="absolute -inset-3 -z-10 animate-ping rounded-3xl bg-royal-200/50" />
      </div>
      <p className="text-sm font-semibold text-ink-500">{label ?? 'Loading COURSENO…'}</p>
    </div>
  );
}
