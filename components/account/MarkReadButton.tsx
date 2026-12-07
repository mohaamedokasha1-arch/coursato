'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCheck, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function MarkReadButton({ disabled }: { disabled?: boolean }) {
  const { locale } = useI18n();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled || busy}
      onClick={async () => {
        setBusy(true);
        await fetch('/api/notifications', { method: 'POST' }).catch(() => undefined);
        router.refresh();
        setBusy(false);
      }}
      className="btn-secondary !py-2 !text-[12px] disabled:opacity-50"
    >
      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <CheckCheck className="h-3.5 w-3.5" aria-hidden />}
      {locale === 'ar' ? 'علّم الكل كمقروء' : 'Mark all read'}
    </button>
  );
}
