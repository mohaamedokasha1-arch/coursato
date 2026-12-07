'use client';

import { useEffect } from 'react';

/**
 * Last-resort boundary: replaces the root layout, so it must render <html>/<body>
 * and cannot rely on Tailwind's compiled stylesheet. Inline styles only.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[courseno] root error', error.digest ?? '', error.message);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', background: '#F7F8FC', color: '#0B1736' }}>
        <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center' }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#5B627A', margin: 0 }}>COURSENO</p>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: '12px 0 8px' }}>The app failed to load</h1>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: '#5B627A', maxWidth: 420, margin: 0 }}>
            A critical error stopped the page from rendering. Reloading usually fixes it. If it does not, the server logs will contain the trace.
          </p>
          {error.digest ? <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#8A90A6', marginTop: 12 }}>trace {error.digest}</p> : null}
          <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" onClick={reset} style={{ border: 0, borderRadius: 10, background: '#2A3F9E', color: '#fff', padding: '10px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Reload the app
            </button>
            <a href="/" style={{ borderRadius: 10, border: '1px solid #D6DAE8', background: '#fff', color: '#0B1736', padding: '10px 18px', fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>
              Homepage
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
