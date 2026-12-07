'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Settings, User } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

export function AccountTabs({ isKid, role }: { isKid: boolean; role: string }) {
  const { locale } = useI18n();
  const pathname = usePathname();
  const home = role === 'parent' ? '/parent' : role === 'instructor' ? '/instructor' : role === 'admin' ? '/admin' : isKid ? '/kids' : '/dashboard';
  const tabs = [
    { href: '/profile', labelEn: 'Profile', labelAr: 'الملف الشخصي', icon: User },
    { href: '/settings', labelEn: 'Settings', labelAr: 'الإعدادات', icon: Settings },
    { href: '/notifications', labelEn: 'Notifications', labelAr: 'الإشعارات', icon: Bell },
  ];
  return (
    <nav aria-label={locale === 'ar' ? 'حسابي' : 'My account'} className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-200 pb-3">
      <div className="flex gap-1">
        {tabs.map((t) => {
          const active = pathname === t.href;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? 'page' : undefined}
              className={cn('inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-bold transition', active ? 'bg-royal-50 text-royal-700' : 'text-ink-500 hover:bg-ink-50 hover:text-navy-900')}
            >
              <t.icon className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? t.labelAr : t.labelEn}
            </Link>
          );
        })}
      </div>
      <Link href={home} className="text-[11.5px] font-bold text-ink-500 hover:text-royal-700">
        {locale === 'ar' ? '← رجوع' : '← Back'}
      </Link>
    </nav>
  );
}
