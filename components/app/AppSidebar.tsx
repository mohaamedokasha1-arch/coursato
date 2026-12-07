'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Award,
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  CalendarClock,
  GraduationCap,
  LayoutDashboard,
  Route,
  Settings,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
  Presentation,
  Users,
} from 'lucide-react';
import type { PublicUser } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { cn, initials } from '@/lib/utils';

type Item = { href: string; labelEn: string; labelAr: string; icon: typeof LayoutDashboard };

const GROUPS: { titleEn: string; titleAr: string; items: Item[] }[] = [
  {
    titleEn: 'Learn',
    titleAr: 'اتعلم',
    items: [
      { href: '/dashboard', labelEn: 'Dashboard', labelAr: 'لوحة التحكم', icon: LayoutDashboard },
      { href: '/my-courses', labelEn: 'My courses', labelAr: 'دوراتي', icon: BookOpen },
      { href: '/learning-path', labelEn: 'Learning path', labelAr: 'مسار التعلم', icon: Route },
      { href: '/progress', labelEn: 'Progress', labelAr: 'التقدم', icon: BarChart3 },
    ],
  },
  {
    titleEn: 'Achievements',
    titleAr: 'الإنجازات',
    items: [
      { href: '/my-vocabulary', labelEn: 'My vocabulary', labelAr: 'مفرداتي', icon: BookMarked },
      { href: '/achievements', labelEn: 'Badges', labelAr: 'الأوسمة', icon: Trophy },
      { href: '/certificates', labelEn: 'Certificates', labelAr: 'الشهادات', icon: Award },
      { href: '/history', labelEn: 'Activity history', labelAr: 'سجل النشاط', icon: CalendarClock },
    ],
  },
  {
    titleEn: 'Account',
    titleAr: 'الحساب',
    items: [
      { href: '/notifications', labelEn: 'Notifications', labelAr: 'الإشعارات', icon: Bell },
      { href: '/profile', labelEn: 'Profile', labelAr: 'الملف الشخصي', icon: User },
      { href: '/settings', labelEn: 'Settings', labelAr: 'الإعدادات', icon: Settings },
    ],
  },
];

const ROLE_LINK: Record<string, Item> = {
  parent: { href: '/parent', labelEn: 'Parent dashboard', labelAr: 'لوحة ولي الأمر', icon: Users },
  instructor: { href: '/instructor', labelEn: 'Instructor studio', labelAr: 'استوديو المدرب', icon: Presentation },
  admin: { href: '/admin', labelEn: 'Admin console', labelAr: 'لوحة الإدارة', icon: ShieldCheck },
};

export function AppSidebar({ user }: { user: PublicUser }) {
  const { locale } = useI18n();
  const pathname = usePathname();
  const roleLink = ROLE_LINK[user.role];

  return (
    <aside className="lg:sticky lg:top-[84px] lg:h-[calc(100vh-100px)]">
      <div className="rounded-2xl border border-ink-200 bg-white p-4 shadow-card">
        <div className="flex items-center gap-2.5">
          <span className={cn('grid h-10 w-10 place-items-center rounded-full text-[12px] font-extrabold text-white', user.avatarColor === 'sun' ? 'bg-sun-400 text-navy-900' : user.avatarColor === 'grape' ? 'bg-grape-500' : user.avatarColor === 'mint' ? 'bg-mint-500' : 'bg-royal-600')}>
            {initials(user.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-navy-950">{user.name}</p>
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink-400">
              {user.level === 'unknown' ? (locale === 'ar' ? 'لسه من غير مستوى' : 'No level yet') : user.level.toUpperCase()} · {locale === 'ar' ? 'كبار' : 'Adults'}
            </p>
          </div>
        </div>

        {roleLink && (
          <Link href={roleLink.href} className="mt-3 flex items-center gap-2 rounded-xl bg-navy-950 px-3 py-2 text-[12px] font-bold text-white hover:bg-navy-900">
            <roleLink.icon className="h-4 w-4 text-sky-300" aria-hidden /> {locale === 'ar' ? roleLink.labelAr : roleLink.labelEn}
          </Link>
        )}

        <nav className="mt-4 space-y-4" aria-label={locale === 'ar' ? 'حسابي' : 'My account'}>
          {GROUPS.map((g) => (
            <div key={g.titleEn}>
              <p className="px-2 pb-1 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-ink-400">{locale === 'ar' ? g.titleAr : g.titleEn}</p>
              <ul className="space-y-0.5">
                {g.items.map((it) => {
                  const active = pathname === it.href || pathname?.startsWith(`${it.href}/`);
                  return (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] font-semibold transition',
                          active ? 'bg-royal-50 text-royal-800' : 'text-ink-600 hover:bg-ink-50 hover:text-navy-900',
                        )}
                      >
                        <it.icon className={cn('h-4 w-4', active ? 'text-royal-600' : 'text-ink-400')} aria-hidden />
                        {locale === 'ar' ? it.labelAr : it.labelEn}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-3 rounded-2xl border border-royal-200 bg-gradient-to-br from-royal-50 to-sky-50 p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-royal-700">
          <Sparkles className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'النهارده' : 'Today'}
        </p>
        <p className="mt-1 text-[12px] leading-5 text-ink-600">
          {locale === 'ar' ? 'درس واحد + ١٠ كلمات = يوم مكتمل.' : 'One lesson + 10 words = a complete day.'}
        </p>
        <Link href="/challenges" className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-700 hover:underline">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'تحدي اليوم' : "Today's challenge"}
        </Link>
      </div>
    </aside>
  );
}
