import Link from 'next/link';
import { Coco } from '@/components/brand/Coco';

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] max-w-3xl flex-col items-center justify-center py-16 text-center">
      <div className="relative">
        <span className="font-display text-[92px] font-extrabold leading-none tracking-tighter text-ink-200 sm:text-[120px]" aria-hidden>404</span>
        <Coco className="absolute -bottom-2 left-1/2 h-24 w-24 -translate-x-1/2" mood="thinking" />
      </div>
      <h1 className="mt-12 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">This page flew away.</h1>
      <p className="mt-2 max-w-md text-[13.5px] leading-7 text-ink-500">
        الصفحة دي مش موجودة. It may have moved, or the link may have a typo. Coco checked twice — she is as confused as you are.
      </p>

      <div className="mt-6 flex w-full max-w-sm flex-col gap-2">
        <Link href="/" className="btn-primary w-full !py-2.5">Back to the homepage</Link>
        <div className="grid grid-cols-2 gap-2">
          <Link href="/courses" className="btn-secondary !py-2.5 !text-[12.5px]">Courses</Link>
          <Link href="/practice" className="btn-secondary !py-2.5 !text-[12.5px]">Practice</Link>
          <Link href="/kids" className="btn-secondary !py-2.5 !text-[12.5px]">Kids</Link>
          <Link href="/search" className="btn-secondary !py-2.5 !text-[12.5px]">Search</Link>
        </div>
      </div>

      <p className="mt-6 text-[11px] text-ink-400">
        Looking for a certificate? <Link href="/verify" className="font-semibold text-royal-700 hover:underline">Verify an ID</Link>
      </p>
    </div>
  );
}
