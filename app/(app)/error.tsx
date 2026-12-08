'use client';

import { useEffect } from 'react';

export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="font-display text-2xl font-extrabold text-navy-950">حصلت مشكلة في تحميل الصفحة</h1>
      <p className="mt-2 text-[13px] text-ink-500">Something went wrong while loading this page.</p>
      <p className="mt-1 text-[12px] text-ink-400">جرّب تحديث الصفحة، ولو المشكلة كملت ارجع للرئيسية.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => reset()} className="btn-primary">حاول تاني / Try again</button>
        <a href="/" className="btn-secondary">الرئيسية / Home</a>
      </div>
    </div>
  );
}
