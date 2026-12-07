import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { currentUser } from '@/lib/db/queries';
import { AccountTabs } from '@/components/app/AccountTabs';

/** Account pages are available to every signed-in role, including kids. */
export default async function AccountLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user) redirect('/login');
  return (
    <div className="container-x py-8">
      <AccountTabs isKid={user.audience === 'kids'} role={user.role} />
      <div className="mt-6">{children}</div>
    </div>
  );
}
