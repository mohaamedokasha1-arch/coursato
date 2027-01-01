'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Menu, Search, X, LayoutDashboard, User, Bell, Sparkles } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { useI18n } from '@/lib/locale-context';
import { cn, initials } from '@/lib/utils';
import type { PublicUser } from '@/lib/types';

const mainNav = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.curriculum', href: '/curriculum' },
  { key: 'nav.kids', href: '/kids' },
  { key: 'nav.adults', href: '/adults' },
  { key: 'nav.courses', href: '/courses' },
] as const;

const practiceNav = [
  { key: 'practice.grammar', href: '/practice/grammar' },
  { key: 'practice.vocabulary', href: '/practice/vocabulary' },
  { key: 'practice.listening', href: '/practice/listening' },
  { key: 'practice.reading', href: '/practice/reading' },
  { key: 'practice.writing', href: '/practice/writing' },
  { key: 'practice.speaking', href: '/practice/speaking' },
  { key: 'practice.pronunciation', href: '/practice/pronunciation' },
  { key: 'practice.conversation', href: '/practice/conversation' },
  { key: 'practice.dictionary', href: '/practice/dictionary' },
  { key: 'practice.stories', href: '/stories' },
  { key: 'practice.challenges', href: '/challenges' },
  { key: 'practice.placement', href: '/placement-test' },
  { key: 'practice.resources', href: '/resources' },
] as const;

const academyNav = [
  { key: 'home.levelsTitle', href: '/levels' },
  { key: 'nav.practiceHub', href: '/practice' },
  { key: 'nav.blog', href: '/blog' },
  { key: 'nav.pricing', href: '/pricing' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.contact', href: '/contact' },
  { key: 'home.faq', href: '/faq' },
] as const;

export function Header({ user, unread = 0 }: { user: PublicUser | null; unread?: number }) {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<null | 'practice' | 'academy' | 'user'>(null);
  const [q, setQ] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  /**
   * Mobile drawer keyboard behaviour: Escape closes it, focus moves into the
   * panel when it opens and returns to the hamburger when it closes, and Tab
   * cycles inside the panel instead of walking into the page behind it.
   */
  useEffect(() => {
    if (!open) return;
    const panel = drawerRef.current;
    const first = panel?.querySelector<HTMLElement>('button, a[href], input, [tabindex]:not([tabindex="-1"])');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>('button, a[href], input, [tabindex]:not([tabindex="-1"])')).filter(
        (el) => !el.hasAttribute('disabled') && el.offsetParent !== null,
      );
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      triggerRef.current?.focus();
    };
  }, [open]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Hide the marketing header inside immersive learning players.
  const immersive = /^\/(learn|kids\/games\/[^/]+|practice\/conversation\/[^/]+|kids\/unit\/[^/]+\/lesson)/.test(pathname ?? '');

  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const { style } = document.body;
    const prev = { position: style.position, top: style.top, width: style.width, overflow: style.overflow };
    style.position = 'fixed';
    style.top = `-${scrollY}px`;
    style.width = '100%';
    style.overflow = 'hidden';
    return () => {
      style.position = prev.position;
      style.top = prev.top;
      style.width = prev.width;
      style.overflow = prev.overflow;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };

  const dashboardHref =
    user?.role === 'admin' ? '/admin' : user?.role === 'instructor' ? '/instructor' : user?.role === 'parent' ? '/parent' : user?.audience === 'kids' ? '/kids' : '/dashboard';

  if (immersive) return null;

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));

  return (
    <>
      <a href="#main" className="skip-link">
        {t('nav.skip')}
      </a>
      <header className="sticky top-0 z-50 border-b border-ink-200/70 bg-white/90 backdrop-blur-md">
        <div className="container-x flex h-[68px] items-center gap-3 min-w-0">
          <Link href="/" aria-label={t('brand.name')} className="shrink-0">
            <Logo locale={locale} compact />
          </Link>

          <nav className="ms-4 hidden items-center gap-1 lg:flex" aria-label="Main">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-[13.5px] font-semibold transition',
                  isActive(item.href) ? 'bg-royal-50 text-royal-700' : 'text-ink-600 hover:bg-ink-50 hover:text-navy-900',
                )}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {t(item.key)}
              </Link>
            ))}

            <div className="relative" ref={menu === 'practice' ? menuRef : undefined}>
              <button
                type="button"
                onClick={() => setMenu(menu === 'practice' ? null : 'practice')}
                aria-expanded={menu === 'practice'}
                className={cn(
                  'flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition',
                  pathname?.startsWith('/practice') ? 'bg-royal-50 text-royal-700' : 'text-ink-600 hover:bg-ink-50 hover:text-navy-900',
                )}
              >
                {t('nav.practice')}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden />
              </button>
              {menu === 'practice' && (
                <div className="absolute start-0 top-full z-50 mt-1 w-[420px] rounded-2xl border border-ink-200 bg-white p-2 shadow-lift" role="menu">
                  <div className="grid grid-cols-2 gap-0.5">
                    {practiceNav.map((p) => (
                      <Link key={p.href} href={p.href} className="rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50 hover:text-royal-700" role="menuitem" onClick={() => setMenu(null)}>
                        {t(p.key)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative" ref={menu === 'academy' ? menuRef : undefined}>
              <button
                type="button"
                onClick={() => setMenu(menu === 'academy' ? null : 'academy')}
                aria-expanded={menu === 'academy'}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold text-ink-600 transition hover:bg-ink-50 hover:text-navy-900"
              >
                {t('nav.academy')}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden />
              </button>
              {menu === 'academy' && (
                <div className="absolute start-0 top-full z-50 mt-1 w-56 rounded-2xl border border-ink-200 bg-white p-2 shadow-lift" role="menu">
                  {academyNav.map((p) => (
                    <Link key={p.href} href={p.href} className="block rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50 hover:text-royal-700" role="menuitem" onClick={() => setMenu(null)}>
                      {t(p.key)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="ms-auto flex items-center gap-2">
            <form onSubmit={submitSearch} className="hidden items-center xl:flex" role="search">
              <label htmlFor="site-search" className="sr-only">
                {t('common.search')}
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute start-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
                <input
                  id="site-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t('common.searchPlaceholder')}
                  className="h-9 w-40 min-w-0 rounded-full border border-ink-200 bg-ink-50 ps-8 pe-3 text-[12.5px] font-medium text-navy-900 placeholder:text-ink-400 focus:border-royal-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-royal-100 2xl:w-56"
                  type="search"
                />
              </div>
            </form>

            <Link
              href="/search"
              className="hidden rounded-full p-2 text-ink-600 hover:bg-ink-100 md:block xl:hidden"
              aria-label={t('common.search')}
            >
              <Search className="h-5 w-5" aria-hidden />
            </Link>

            <span className="hidden shrink-0 sm:block">
              <LanguageSwitcher />
            </span>

            {user ? (
              <>
                <Link href="/notifications" className="relative hidden rounded-full p-2 text-ink-600 hover:bg-ink-100 sm:block" aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}>
                  <Bell className="h-5 w-5" aria-hidden />
                  {unread > 0 && <span className="absolute end-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-coral-500 px-1 text-[9.5px] font-bold text-white">{unread > 9 ? '9+' : unread}</span>}
                </Link>
                <div className="relative shrink-0" ref={menu === 'user' ? menuRef : undefined}>
                  <button
                    type="button"
                    onClick={() => setMenu(menu === 'user' ? null : 'user')}
                    aria-expanded={menu === 'user'}
                    className="flex shrink-0 items-center gap-2 rounded-full border border-ink-200 bg-white py-1 pe-2.5 ps-1 hover:border-ink-300"
                    aria-label={locale === 'ar' ? 'حسابي' : 'My account'}
                  >
                    <span className={cn('grid h-7 w-7 place-items-center rounded-full text-[11px] font-extrabold text-white', user.avatarColor === 'sun' ? 'bg-sun-400 text-navy-900' : user.avatarColor === 'grape' ? 'bg-grape-500' : 'bg-royal-600')}>
                      {initials(user.name)}
                    </span>
                    <span className="hidden max-w-24 truncate text-[12.5px] font-bold text-navy-900 sm:block">{user.name.split(' ')[0]}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-ink-400" aria-hidden />
                  </button>
                  {menu === 'user' && (
                    <div className="absolute end-0 top-full z-50 mt-1 w-56 overflow-hidden rounded-2xl border border-ink-200 bg-white py-1.5 shadow-lift" role="menu">
                      <div className="border-b border-ink-100 px-3 pb-2 pt-1">
                        <p className="truncate text-[13px] font-bold text-navy-900">{user.name}</p>
                        <p className="truncate text-[11px] text-ink-400">{user.email}</p>
                      </div>
                      <Link href={dashboardHref} className="flex items-center gap-2 px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50" role="menuitem">
                        <LayoutDashboard className="h-4 w-4" aria-hidden /> {t('nav.dashboard')}
                      </Link>
                      {user.audience === 'kids' ? (
                        <Link href="/kids" className="flex items-center gap-2 px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50" role="menuitem">
                          <Sparkles className="h-4 w-4" aria-hidden /> {t('kids.title')}
                        </Link>
                      ) : (
                        <Link href="/profile" className="flex items-center gap-2 px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50" role="menuitem">
                          <User className="h-4 w-4" aria-hidden /> {t('nav.profile')}
                        </Link>
                      )}
                      <Link href="/settings" className="flex items-center gap-2 px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-ink-50" role="menuitem">
                        <User className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'إعدادات الحساب' : 'Account settings'}
                      </Link>
                      <LogoutButton />
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="hidden rounded-xl px-3 py-2 text-[13px] font-bold text-navy-900 hover:bg-ink-100 sm:block">
                  {t('nav.login')}
                </Link>
                <Link href="/register" className="btn-primary hidden !px-3.5 !py-2 !text-[12.5px] sm:inline-flex">
                  {t('nav.register')}
                </Link>
              </>
            )}

            <button
              type="button"
              ref={triggerRef}
              onClick={() => setOpen(true)}
              className="rounded-lg border border-ink-200 p-2 text-navy-900 hover:bg-ink-100 lg:hidden"
              aria-label={t('nav.menu')}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-navy-950/40" onClick={() => setOpen(false)} aria-hidden />
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            className="absolute inset-y-0 end-0 flex w-[min(92vw,380px)] flex-col overscroll-contain bg-white shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3">
              <Logo locale={locale} compact />
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-2 hover:bg-ink-100" aria-label={t('nav.close')}>
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
              <form onSubmit={submitSearch} className="mb-4" role="search">
                <div className="relative">
                  <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('common.searchPlaceholder')} className="input ps-9" type="search" aria-label={t('common.search')} />
                </div>
              </form>
              <nav aria-label="Mobile">
                <p className="px-1 pb-1 text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{t('nav.learn')}</p>
                {[...mainNav, ...academyNav].map((item) => (
                  <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2.5 text-sm font-bold text-navy-900 hover:bg-ink-50" onClick={() => setOpen(false)}>
                    {t(item.key)}
                  </Link>
                ))}
                <p className="mt-4 px-1 pb-1 text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{t('nav.practiceHub')}</p>
                {practiceNav.map((p) => (
                  <Link key={p.href} href={p.href} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50" onClick={() => setOpen(false)}>
                    {t(p.key)}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="border-t border-ink-100 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {user ? (
                <div className="space-y-2">
                  <Link href={dashboardHref} className="btn-primary w-full" onClick={() => setOpen(false)}>
                    {t('nav.dashboard')}
                  </Link>
                  <LogoutButton full />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/login" className="btn-secondary" onClick={() => setOpen(false)}>
                    {t('nav.login')}
                  </Link>
                  <Link href="/register" className="btn-primary" onClick={() => setOpen(false)}>
                    {t('nav.register')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function LogoutButton({ full = false }: { full?: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
        router.refresh();
      }}
      className={cn('flex items-center gap-2 text-[13px] font-semibold text-coral-600 hover:bg-coral-50', full ? 'btn-secondary w-full !text-coral-600' : 'w-full px-3 py-2')}
    >
      <LogOut className="h-4 w-4" aria-hidden /> {t('nav.logout')}
    </button>
  );
}
