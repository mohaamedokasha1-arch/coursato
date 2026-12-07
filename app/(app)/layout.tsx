import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { currentUser } from '@/lib/db/queries';
import { AppSidebar } from '@/components/app/AppSidebar';

/**
 * Authenticated student shell. Middleware-free auth: the server layout
 * resolves the session cookie and redirects anonymous visitors. Every page
 * inside re-checks the session, so this is UX convenience, not security.
 */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user) redirect('/login?next=/dashboard');
  if (user.role === 'parent') redirect('/parent');
  if (user.role === 'instructor') redirect('/instructor');
  if (user.role === 'admin') redirect('/admin');
  if (user.audience === 'kids') redirect('/kids');

  return (
    <div className="container-x grid gap-6 py-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:py-8">
      <AppSidebar user={user} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
