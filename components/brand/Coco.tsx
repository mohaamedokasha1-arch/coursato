import { cn } from '@/lib/utils';

/**
 * COCO — the COURSENO Kids mascot.
 * A friendly owl with a graduation cap, drawn as inline SVG so it stays
 * crisp, themeable and animation-ready. `mood` changes eyes/beak.
 */
export type CocoMood = 'happy' | 'thinking' | 'cheer' | 'sleepy' | 'oops';

export function Coco({
  className = 'h-24 w-24',
  mood = 'happy',
  animate = true,
  title = 'Coco the owl',
}: {
  className?: string;
  mood?: CocoMood;
  animate?: boolean;
  title?: string;
}) {
  const eyes =
    mood === 'happy' || mood === 'cheer'
      ? { rx: 4.4, ry: 5.4 }
      : mood === 'thinking'
        ? { rx: 3.6, ry: 4.6 }
        : mood === 'sleepy'
          ? { rx: 4.6, ry: 1.4 }
          : { rx: 4.8, ry: 4.8 };
  const beak =
    mood === 'oops' ? 'M34 44c2.6 3.2 5.4 3.2 8 0' : mood === 'cheer' ? 'M34 42.5c2.6 6 5.4 6 8 0' : 'M34 43c2.8 4.4 5.2 4.4 8 0';

  return (
    <svg
      viewBox="0 0 76 76"
      className={cn(className, animate && 'animate-bob')}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* body */}
      <ellipse cx="38" cy="44" rx="23" ry="25" fill="#8B4BF8" />
      <ellipse cx="38" cy="50" rx="17" ry="18" fill="#F8F4FF" />
      {/* ear tufts */}
      <path d="M20 24c-1 5 .5 8 3.5 10L21 19Z" fill="#6A1FD0" />
      <path d="M56 24c1 5-.5 8-3.5 10L55 19Z" fill="#6A1FD0" />
      {/* wings */}
      <ellipse cx="16" cy="46" rx="5.2" ry="11" fill="#7C2DEC" />
      <ellipse cx="60" cy="46" rx="5.2" ry="11" fill="#7C2DEC" />
      {/* graduation cap */}
      <path d="M38 13 62 21 38 29 14 21Z" fill="#142744" />
      <path d="M52 24v7.5c0 2.4-6.3 4.3-14 4.3s-14-1.9-14-4.3V24" fill="#1E3A63" />
      <path d="M60 22.5v10" stroke="#FFC620" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="60" cy="34" r="2.4" fill="#FFC620" />
      {/* eyes */}
      <ellipse cx="29" cy="40" rx="8.4" ry="8.6" fill="#fff" />
      <ellipse cx="47" cy="40" rx="8.4" ry="8.6" fill="#fff" />
      <ellipse cx="29" cy="41" rx={eyes.rx} ry={eyes.ry} fill="#232936" />
      <ellipse cx="47" cy="41" rx={eyes.rx} ry={eyes.ry} fill="#232936" />
      {mood !== 'sleepy' && (
        <>
          <circle cx="30.6" cy="38.6" r="1.5" fill="#fff" />
          <circle cx="48.6" cy="38.6" r="1.5" fill="#fff" />
        </>
      )}
      {/* beak */}
      <path d={beak} stroke="#FF9F1C" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      {/* cheeks */}
      {mood !== 'oops' && (
        <>
          <circle cx="21" cy="48" r="3.2" fill="#FFA171" opacity=".55" />
          <circle cx="55" cy="48" r="3.2" fill="#FFA171" opacity=".55" />
        </>
      )}
      {/* feet */}
      <path d="M30 68h6M29 68l-1.5-4M35 68l1.5-4M40 68h6M39 68l-1.5-4M45 68l1.5-4M33 68l-1.5 3M42 68l1.5 3" stroke="#FF9F1C" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CocoBubble({
  children,
  className,
  mood = 'happy',
  size = 'h-16 w-16',
}: {
  children: React.ReactNode;
  className?: string;
  mood?: CocoMood;
  size?: string;
}) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <Coco className={cn(size, 'shrink-0')} mood={mood} />
      <div className="relative rounded-3xl rounded-tl-md border-2 border-grape-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 shadow-sm">
        <span className="absolute -start-2 top-3 h-3 w-3 rotate-45 border-b-2 border-s-2 border-grape-200 bg-white" aria-hidden />
        {children}
      </div>
    </div>
  );
}
