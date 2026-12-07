'use client';

import { useState } from 'react';
import { Database, X } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

/** Honest banner: tells the user which storage backend is active. */
export function StorageNotice({ mode }: { mode: 'local' | 'cloud' | 'kv' }) {
  const { t, locale } = useI18n();
  const [hidden, setHidden] = useState(false);
  if (mode === 'cloud' || hidden) return null;
  return (
    <div className="border-b border-sun-200 bg-sun-50">
      <div className="container-x flex items-center gap-3 py-2 text-[12px] font-medium text-sun-900">
        <Database className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <p className="flex-1">
          <span className="font-bold">
            {mode === 'kv' ? (locale === 'ar' ? 'تخزين سحابي' : 'Cloud storage') : t('common.demoMode')}:
          </span>{' '}
          {mode === 'kv'
            ? locale === 'ar'
              ? 'الحسابات والتقدم والشهادات محفوظة في قاعدة بيانات Cloudflare KV بتاعة الموقع.'
              : "Accounts, progress and certificates are stored in this site's Cloudflare KV database."
            : locale === 'ar'
              ? 'البيانات محفوظة على الخادم ده في /data المحلي. اربط Supabase في .env للمزامنة السحابية.'
              : 'Accounts, progress and certificates are stored on this server in the local demo database. Add Supabase keys in .env to switch to cloud persistence.'}
        </p>
        <button type="button" onClick={() => setHidden(true)} className="rounded p-1 hover:bg-sun-100" aria-label={t('common.close')}>
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
