'use client';

import { useEffect } from 'react';

const KEY = 'courseno:chunk-reload';

/**
 * A deploy can remove the JS chunk the open tab still points at, and a client
 * navigation then lands on an empty page. Reload once automatically instead.
 */
export function ChunkReload() {
  useEffect(() => {
    const reloadOnce = () => {
      try {
        if (sessionStorage.getItem(KEY)) return;
        sessionStorage.setItem(KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      window.location.reload();
    };
    const onError = (event: Event) => {
      const message = String((event as ErrorEvent).message || '');
      const target = event.target as HTMLScriptElement | null;
      const scriptFailed = !!target && target.tagName === 'SCRIPT' && (target.src || '').includes('/_next/static/');
      if (scriptFailed || /ChunkLoadError|Loading chunk|Loading CSS chunk|dynamically imported module/i.test(message)) reloadOnce();
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason as { name?: string; message?: string } | string | undefined;
      const message = typeof reason === 'string' ? reason : String((reason && (reason.name || reason.message)) || '');
      if (/ChunkLoadError|Loading chunk|dynamically imported module/i.test(message)) reloadOnce();
    };
    window.addEventListener('error', onError, true);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError, true);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);
  return null;
}
