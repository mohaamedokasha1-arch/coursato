'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Server errors are already logged server-side; this keeps a breadcrumb in the browser.
    console.error('[courseno] route error', error.digest ?? '', error.message);
  }, [error]);

  return (
    <div className="container-x flex min-h-[70vh] max-w-2xl flex-col items-center justify-center py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-50 text-coral-600">
        <AlertTriangle className="h-7 w-7" aria-hidden />
      </span>
      <h1 className="mt-4 font-display text-2xl font-extrabold text-navy-950">Something broke on our side</h1>
      <p className="mt-2 max-w-md text-[13px] leading-7 text-ink-500">
        حدث خطأ غير متوقع. Your progress is saved — this screen is a rendering failure, not lost data. Try again, and if it keeps happening, message us.
      </p>
      {error.digest && <p className="mt-2 rounded-lg bg-ink-100 px-2.5 py-1 font-mono text-[10.5px] text-ink-500">trace {error.digest}</p>}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={reset} className="btn-primary !py-2.5">
          <RefreshCw className="h-4 w-4" aria-hidden /> Try again
        </button>
        <Link href="/dashboard" className="btn-secondary !py-2.5">Go to dashboard</Link>
        <Link href="/contact" className="btn-secondary !py-2.5">Report it</Link>
      </div>
    </div>
  );
}
