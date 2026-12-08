import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { PublicUser, StoredUser } from '@/lib/types';

const SESSION_COOKIE = 'courseno_session';
const SESSION_TTL_DAYS = 14;

/* ── Password hashing (scrypt) ─────────────────────────────────────
 * scrypt is memory-hard and ships with Node — no extra dependency.
 * Format: scrypt$N$r$p$saltHex$hashHex
 */
export function hashPassword(password: string): string {
  const N = 16384, r = 8, p = 1;
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password.normalize('NFKC'), salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 });
  return `scrypt$${N}$${r}$${p}$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  try {
    const [scheme, N, r, p, saltHex, hashHex] = stored.split('$');
    if (scheme !== 'scrypt') return false;
    const expected = Buffer.from(hashHex, 'hex');
    const actual = crypto.scryptSync(password.normalize('NFKC'), Buffer.from(saltHex, 'hex'), expected.length, {
      N: Number(N),
      r: Number(r),
      p: Number(p),
      maxmem: 64 * 1024 * 1024,
    });
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

/* ── Signed session tokens (HMAC, stateless, httpOnly) ─────────────
 * payload: { uid, role, exp }
 */
function secret(): string {
  const s = process.env.COURSENO_SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === 'production') {
    // Deterministic-per-database fallback keeps sessions stable across
    // restarts but is NOT production-safe; surface it loudly in the logs.
    // eslint-disable-next-line no-console
    console.warn('[COURSENO] COURSENO_SESSION_SECRET is missing. Set a 32+ char random secret in production.');
  }
  return 'courseno-dev-secret-do-not-use-in-production-please-set-env';
}

function b64url(buf: Buffer | string) {
  return Buffer.from(buf).toString('base64url');
}

export type SessionPayload = { uid: string; role: string; exp: number; aud?: 'kids' | 'adults' };

export function signSession(payload: SessionPayload): string {
  const body = b64url(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function readSessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SessionPayload;
    if (!payload?.uid || !payload?.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(payload: Omit<SessionPayload, 'exp'>) {
  const full: SessionPayload = { ...payload, exp: Date.now() + SESSION_TTL_DAYS * 86_400_000 };
  const store = await cookies();
  store.set(SESSION_COOKIE, signSession(full), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_DAYS * 86_400,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(SESSION_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  return readSessionToken(store.get(SESSION_COOKIE)?.value);
}

export const PASSWORD_RULES = {
  min: 8,
  test(pw: string) {
    return {
      length: pw.length >= 8,
      letter: /[a-zA-Z]/.test(pw),
      number: /\d/.test(pw),
    };
  },
};

/** Stable codes so clients can render the rule in the user's own language. */
export type PasswordIssue = 'length' | 'letter' | 'number';

export function passwordIssueCodes(pw: string): PasswordIssue[] {
  const r = PASSWORD_RULES.test(pw);
  const out: PasswordIssue[] = [];
  if (!r.length) out.push('length');
  if (!r.letter) out.push('letter');
  if (!r.number) out.push('number');
  return out;
}

export function passwordIssues(pw: string): string[] {
  const labels: Record<PasswordIssue, string> = {
    length: 'At least 8 characters',
    letter: 'At least one letter',
    number: 'At least one number',
  };
  return passwordIssueCodes(pw).map((c) => labels[c]);
}

/* ── Password reset tokens (signed, 30 min) ───────────────────────── */
export function signResetToken(uid: string): string {
  const payload = { uid, exp: Date.now() + 30 * 60_000, kind: 'reset' };
  const body = b64url(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret()).update(`reset:${body}`).digest('base64url');
  return `${body}.${sig}`;
}

export function readResetToken(token: string): { uid: string } | null {
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', secret()).update(`reset:${body}`).digest('base64url');
  const a = Buffer.from(sig), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (p.kind !== 'reset' || p.exp < Date.now()) return null;
    return { uid: p.uid };
  } catch {
    return null;
  }
}

export function toPublicUser(u: StoredUser): PublicUser {
  const { passwordHash: _ph, ...rest } = u;
  return rest;
}

/* ── Role guards (server-side) ───────────────────────────────────── */
export function assertRole(user: PublicUser | null, roles: PublicUser['role'][]): PublicUser {
  if (!user) throw new AuthError('Not signed in', 401);
  if (!roles.includes(user.role)) throw new AuthError('You do not have permission to do that', 403);
  return user;
}

export class AuthError extends Error {
  status: number;
  constructor(message: string, status = 401) {
    super(message);
    this.status = status;
  }
}

export function demoAuthAllowed() {
  // Demo accounts exist only in local demo mode and when demo seeding is on.
  // They are hard-disabled in production builds so a public deployment can never
  // be entered as admin with a published password; set COURSENO_DEMO_ACCOUNTS=on
  // to opt back in deliberately (e.g. a staging environment).
  if (process.env.NODE_ENV === 'production') {
    return process.env.COURSENO_DEMO_ACCOUNTS === 'on';
  }
  return process.env.COURSENO_DEMO_ACCOUNTS !== 'off';
}
