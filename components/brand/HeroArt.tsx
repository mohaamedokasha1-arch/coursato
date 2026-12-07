import { Coco } from '@/components/brand/Coco';

/**
 * Original hero illustration: an adult learner at a desk with a laptop while a
 * child and Coco study together on a rug — "kids and adults, one academy".
 * Inline SVG keeps it dependency-free, crisp and themeable.
 */
export function HeroArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 460" className={className} role="img" aria-label="A child and an adult learning English together with Coco the owl" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ha-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EEF4FF" />
          <stop offset="1" stopColor="#E3ECF8" />
        </linearGradient>
        <linearGradient id="ha-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#92DCFF" />
          <stop offset="1" stopColor="#DBF2FF" />
        </linearGradient>
        <linearGradient id="ha-desk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F9A306" />
          <stop offset="1" stopColor="#FFC620" />
        </linearGradient>
      </defs>

      {/* room */}
      <rect x="18" y="18" width="524" height="424" rx="40" fill="url(#ha-bg)" />
      <circle cx="470" cy="86" r="42" fill="#FFC620" opacity=".35" />
      <rect x="330" y="54" width="180" height="150" rx="18" fill="url(#ha-window)" />
      <path d="M420 54v150M330 129h180" stroke="#fff" strokeWidth="7" opacity=".9" />
      <path d="M352 96c10-16 26-16 36 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".8" />

      {/* rug */}
      <ellipse cx="196" cy="392" rx="156" ry="34" fill="#79EBB6" opacity=".55" />
      <ellipse cx="196" cy="392" rx="112" ry="22" fill="#B4F5D5" opacity=".8" />

      {/* child on rug */}
      <g>
        <ellipse cx="150" cy="356" rx="46" ry="14" fill="#142744" opacity=".08" />
        <path d="M124 352c0-30 12-52 26-52s26 22 26 52Z" fill="#3B66FB" />
        <circle cx="150" cy="286" r="22" fill="#F7CBA1" />
        <path d="M130 282c0-14 9-24 20-24s20 10 20 24c-6-6-13-8-20-8s-14 2-20 8Z" fill="#232936" />
        <circle cx="143" cy="288" r="2.4" fill="#232936" />
        <circle cx="157" cy="288" r="2.4" fill="#232936" />
        <path d="M145 296c3 3 7 3 10 0" stroke="#232936" strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="120" y="332" width="60" height="12" rx="6" fill="#FFC620" />
        <rect x="112" y="322" width="30" height="22" rx="4" fill="#fff" stroke="#B8C0CF" strokeWidth="2" />
      </g>

      {/* coco */}
      <g transform="translate(228 250) scale(.92)">
        <Coco className="h-24 w-24" animate={false} />
      </g>

      {/* adult at desk */}
      <g>
        <ellipse cx="404" cy="392" rx="74" ry="18" fill="#142744" opacity=".08" />
        <rect x="330" y="300" width="150" height="88" rx="10" fill="#fff" />
        <rect x="330" y="300" width="150" height="12" rx="6" fill="url(#ha-desk)" />
        <rect x="352" y="322" width="52" height="38" rx="5" fill="#1E3A63" />
        <rect x="356" y="326" width="44" height="26" rx="3" fill="#5DC8FF" opacity=".8" />
        <path d="M356 332h44M356 338h34" stroke="#fff" strokeWidth="2" opacity=".8" />
        <rect x="414" y="330" width="48" height="30" rx="4" fill="#F0E8FF" stroke="#C9ABFF" strokeWidth="2" />
        <circle cx="438" cy="345" r="7" fill="#8B4BF8" opacity=".3" />
        {/* person */}
        <path d="M370 300c0-32 14-54 34-54s34 22 34 54Z" fill="#1E3A63" />
        <circle cx="404" cy="222" r="24" fill="#E9B98B" />
        <path d="M380 218c2-18 12-28 24-28s22 10 24 28c-8-8-16-10-24-10s-16 2-24 10Z" fill="#232936" />
        <circle cx="396" cy="224" r="2.6" fill="#232936" />
        <circle cx="412" cy="224" r="2.6" fill="#232936" />
        <path d="M398 233c4 3 8 3 12 0" stroke="#232936" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M352 300c8-12 18-16 26-14M456 300c-8-12-18-16-26-14" stroke="#1E3A63" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* floating word chips */}
      <g fontFamily="Plus Jakarta Sans Variable, sans-serif" fontWeight="800">
        <g transform="rotate(-6 96 152)">
          <rect x="52" y="132" width="88" height="40" rx="14" fill="#fff" stroke="#B4F5D5" strokeWidth="3" />
          <text x="96" y="158" fontSize="17" fill="#0B9A5F" textAnchor="middle">Hello</text>
        </g>
        <g transform="rotate(5 250 108)">
          <rect x="206" y="86" width="92" height="40" rx="14" fill="#fff" stroke="#FFE988" strokeWidth="3" />
          <text x="252" y="112" fontSize="17" fill="#B75606" textAnchor="middle">Speak</text>
        </g>
        <g transform="rotate(-4 470 250)">
          <rect x="426" y="230" width="100" height="40" rx="14" fill="#fff" stroke="#C9ABFF" strokeWidth="3" />
          <text x="476" y="256" fontSize="17" fill="#6A1FD0" textAnchor="middle">Grow</text>
        </g>
        <g transform="rotate(7 300 424)">
          <rect x="256" y="404" width="104" height="38" rx="14" fill="#fff" stroke="#92DCFF" strokeWidth="3" />
          <text x="308" y="429" fontSize="16" fill="#1A75C4" textAnchor="middle">A1 → C2</text>
        </g>
      </g>

      {/* progress ribbon */}
      <g transform="translate(56 336)">
        <rect width="118" height="44" rx="14" fill="#fff" stroke="#D9DDE6" strokeWidth="2" />
        <text x="14" y="19" fontSize="10" fontWeight="700" fill="#6A7793" fontFamily="Plus Jakarta Sans Variable, sans-serif">DAILY GOAL</text>
        <rect x="14" y="27" width="90" height="8" rx="4" fill="#EEF0F4" />
        <rect x="14" y="27" width="64" height="8" rx="4" fill="#3B66FB" />
      </g>
    </svg>
  );
}

export function KidsParadeArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 300" className={className} role="img" aria-label="Colourful learning shapes, letters and stars" xmlns="http://www.w3.org/2000/svg">
      <circle cx="82" cy="90" r="46" fill="#FFC620" />
      <rect x="150" y="40" width="70" height="70" rx="18" fill="#3B66FB" transform="rotate(-8 185 75)" />
      <path d="M300 32l38 66h-76Z" fill="#16BD75" />
      <circle cx="420" cy="84" r="40" fill="#FE4E12" opacity=".85" />
      <path d="M88 214c0-24 16-44 36-44s36 20 36 44Z" fill="#8B4BF8" />
      <rect x="176" y="170" width="64" height="64" rx="32" fill="#36AEF8" />
      <path d="M300 236l30-52 30 52Z" fill="#FF7138" />
      <g fontFamily="Baloo 2 Variable, sans-serif" fontWeight="700" fill="#142744">
        <text x="44" y="286" fontSize="40">A</text>
        <text x="150" y="286" fontSize="40" fill="#2091E6">B</text>
        <text x="258" y="286" fontSize="40" fill="#0B9A5F">C</text>
        <text x="368" y="286" fontSize="40" fill="#7C2DEC">D</text>
      </g>
      <path d="M436 160l10 20 22 3-16 15 4 22-20-10-20 10 4-22-16-15 22-3Z" fill="#FFC620" />
    </svg>
  );
}
