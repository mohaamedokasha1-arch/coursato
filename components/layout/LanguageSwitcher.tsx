'use client';

import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <div className={cn('inline-flex items-center rounded-full border border-ink-200 bg-white p-0.5', className)} role="group" aria-label={t('nav.language')}>
      {(['en', 'ar'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={cn(
            'rounded-full px-2.5 py-1 text-[11.5px] font-bold transition',
            locale === l ? 'bg-navy-900 text-white' : 'text-ink-500 hover:text-navy-900',
          )}
        >
          {l === 'en' ? 'EN' : 'عربي'}
        </button>
      ))}
    </div>
  );
}
