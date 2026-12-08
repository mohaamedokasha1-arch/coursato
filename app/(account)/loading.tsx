import { Coco } from '@/components/brand/Coco';

export default function AccountAreaLoading() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center gap-3 py-16" role="status" aria-live="polite">
      <Coco className="h-16 w-16 animate-pulse" mood="sleepy" />
      <p className="text-[12px] font-semibold text-ink-400">Loading…</p>
    </div>
  );
}
