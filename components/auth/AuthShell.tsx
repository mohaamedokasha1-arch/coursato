import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandIcon } from '@/components/brand/Logo';

/**
 * Shared shell for authentication screens. Server component so both /login
 * and /register can render identically without duplicating markup.
 */
export function AuthShell({
  title,
  text,
  children,
  footer,
  aside,
}: {
  title: string;
  text: string;
  children: ReactNode;
  footer?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-royal-50/60 via-white to-white">
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-navy-950">
            <BrandIcon className="h-9 w-9" />
            <span className="font-display text-lg font-extrabold tracking-tight">COURSENO</span>
          </Link>
          <h1 className="mt-7 font-display text-3xl font-extrabold tracking-tight text-navy-950">{title}</h1>
          <p className="mt-2 text-[13.5px] leading-6 text-ink-500">{text}</p>
          <div className="mt-6 rounded-2xl border border-ink-200 bg-white p-5 shadow-card">{children}</div>
          {footer && <div className="mt-4 text-center text-[12.5px] text-ink-500">{footer}</div>}
        </div>
        <div className="hidden lg:block">{aside}</div>
      </div>
    </div>
  );
}
