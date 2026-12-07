/**
 * Edge-safe session verification.
 *
 * `lib/auth.ts` imports `node:crypto`, `cookies()` and does scrypt hashing, none of
 * which exist on the Edge runtime used by middleware. This module re-implements
 * only the HMAC check with Web Crypto so the two runtimes agree on exactly one
 * thing: is this cookie a session we signed, and what role does it carry.
 *
 * Verification (not verification *and* trust) still happens in the route handlers
 * on Node — middleware is a fast-path guard, never the only guard.
 */

export const SESSION_COOKIE = 'courseno_session';

export type EdgeSession = { uid: string; role: string; exp: number; aud?: 'kids' | 'adults' };

function secret(): string {
  const s = process.env.COURSENO_SESSION_SECRET;
  if (s && s.length >= 32) return s;
  return 'courseno-dev-secret-do-not-use-in-production-please-set-env';
}

function toB64url(bytes: Uint8Array): string {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(s: string): Uint8Array {
  const padded = s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

/** Constant-time-ish comparison for equal-length byte arrays. */
function safeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function readEdgeSession(token: string | undefined | null): Promise<EdgeSession | null> {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;

  try {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret()),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign'],
    );
    const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body));
    if (!safeEqual(fromB64url(sig), new Uint8Array(mac))) return null;

    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Partial<EdgeSession>;
    if (!payload?.uid || !payload?.role || !payload?.exp || payload.exp < Date.now()) return null;
    return { uid: payload.uid, role: payload.role, exp: payload.exp, aud: payload.aud };
  } catch {
    return null;
  }
}

/**
 * Where a given role belongs. Mirrors the redirects in `app/(app)/layout.tsx`,
 * `app/admin/page.tsx`, `app/instructor/page.tsx` and `app/api/auth/demo/route.ts`.
 * Kept in one place so a role only has to be re-homed once.
 */
export function homeForRole(role: string, aud?: 'kids' | 'adults'): string {
  // A child has a guardian and no dashboard of their own; the learner area is
  // for adults, so children are homed at the kids hub.
  if (aud === 'kids' && role === 'student') return '/kids';
  switch (role) {
    case 'admin':
      return '/admin';
    case 'instructor':
      return '/instructor';
    case 'parent':
      return '/parent';
    default:
      return '/dashboard';
  }
}
