const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function Flower({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const petal = [
    `M ${cx} ${cy - r * 0.18}`,
    `C ${cx - r * 0.62} ${cy - r * 0.42}, ${cx - r * 0.5} ${cy - r * 1.02}, ${cx} ${cy - r * 0.96}`,
    `C ${cx + r * 0.5} ${cy - r * 1.02}, ${cx + r * 0.62} ${cy - r * 0.42}, ${cx} ${cy - r * 0.18}`,
    "Z",
  ].join(" ");

  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          d={petal}
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.13} />
      {[36, 108, 180, 252, 324].map((angle) => (
        <circle
          key={angle}
          cx={cx + Math.sin((angle * Math.PI) / 180) * r * 0.34}
          cy={cy - Math.cos((angle * Math.PI) / 180) * r * 0.34}
          r={r * 0.045}
        />
      ))}
    </g>
  );
}

export function Bouquet({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 230" className={className} {...svgProps}>
      {/* stems */}
      <path d="M118 226c-2-38-10-64-28-86" />
      <path d="M121 226c5-34 16-58 34-78" />
      <path d="M119 226c0-30 1-52 3-72" />

      {/* leaves */}
      <path d="M101 172c-15-4-26-13-32-27 16 3 27 13 32 27Z" />
      <path d="M100 156c14-4 24-13 29-26-14 3-24 13-29 26Z" />
      <path d="M134 170c13-6 22-16 25-30-14 5-23 16-25 30Z" />
      <path d="M126 146c-11-6-18-15-20-27 12 4 19 15 20 27Z" />
      <path d="M146 186c12-3 20-10 24-21-12 2-20 10-24 21Z" />
      <path d="M91 196c-11-3-19-10-23-20 12 2 20 10 23 20Z" />

      {/* blossoms */}
      <Flower cx={84} cy={122} r={27} />
      <Flower cx={154} cy={134} r={31} />
      <Flower cx={120} cy={88} r={21} />
      <Flower cx={190} cy={112} r={16} />
      <Flower cx={54} cy={152} r={14} />
      <Flower cx={170} cy={68} r={11} />

      {/* buds */}
      <path d="M196 154c9-2 15-9 17-18 3 10-3 18-17 18Z" />
      <path d="M40 116c-6-3-9-9-8-16 6 3 9 9 8 16Z" />
    </svg>
  );
}

export function Bloom({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} {...svgProps}>
      <Flower cx={32} cy={32} r={22} />
    </svg>
  );
}

export function Daisy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} {...svgProps}>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="32"
          cy="20"
          rx="3.4"
          ry="9"
          transform={`rotate(${i * 45} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="3" />
    </svg>
  );
}

export function Rings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 58" className={className} {...svgProps}>
      <circle cx="24" cy="36" r="16" />
      <circle cx="48" cy="36" r="16" />
      <path d="M48 20l-5-6 5-8 5 8-5 6Z" />
      <path d="M43 14h10" />
    </svg>
  );
}

export function Envelope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 66 54" className={className} {...svgProps}>
      <rect x="5" y="11" width="56" height="38" rx="2.5" />
      <path d="M5 14l28 20 28-20" />
      <path d="M5 47l19-16M61 47L42 31" />
    </svg>
  );
}

export function Cake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} {...svgProps}>
      <path d="M8 54h48" />
      <path d="M12 54V39h40v15" />
      <path d="M18 39v-9h28v9" />
      <path d="M24 30v-8h16v8" />
      <path d="M12 45c4 2 6 2 10 0s6-2 10 0 6 2 10 0 6-2 10 0" />
      <path d="M32 22v-5" />
      <path d="M32 10c2.2 2.2 2.2 4.4 0 6.6-2.2-2.2-2.2-4.4 0-6.6Z" />
    </svg>
  );
}

export function Doves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 54" className={className} {...svgProps}>
      <path d="M4 26c7-1 12-5 15-11 2 7 7 10 14 10-6 5-13 6-20 4l-6 6 2-7c-2-1-4-1-5-2Z" />
      <path d="M44 20c6-1 10-4 12-9 2 6 6 8 11 8-5 4-10 5-16 3l-5 5 2-6c-2 0-3-1-4-1Z" />
    </svg>
  );
}

/**
 * Scattered line-art florals that sit behind the banner copy.
 * Hidden progressively on small screens so the hero stays legible.
 */
export default function HeroDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden text-blush/70 dark:text-blush/40">
      <Bouquet className="absolute -right-[4%] -top-[2%] hidden w-[26%] max-w-[300px] rotate-[-10deg] opacity-80 sm:block lg:w-[22%]" />
      <Bouquet className="absolute -left-[7%] top-[34%] hidden w-[28%] max-w-[320px] rotate-[8deg] opacity-70 sm:block lg:w-[23%]" />

      <Bloom className="absolute left-[5%] top-[2%] w-5 opacity-80 sm:left-[13%] sm:top-[14%] sm:w-10" />
      <Rings className="absolute left-[19%] top-[15%] hidden w-10 opacity-75 sm:left-[24%] sm:block sm:w-12" />
      <Daisy className="absolute right-[5%] top-[2%] w-4 opacity-80 sm:right-[14%] sm:top-[32%] sm:w-7" />
      <Envelope className="absolute right-[8%] top-[44%] hidden w-9 opacity-75 sm:right-[26%] sm:top-[45%] sm:block sm:w-11" />

      <Bloom className="absolute hidden w-11 opacity-75 sm:left-[29%] sm:top-[44%] sm:block" />
      <Bloom className="absolute hidden w-8 opacity-70 sm:left-[10%] sm:top-[49%] sm:block" />
      <Daisy className="absolute hidden w-5 opacity-70 sm:right-[5%] sm:top-[39%] sm:block" />
      <Cake className="absolute hidden w-10 opacity-75 sm:left-[37%] sm:top-[45%] sm:block" />
      <Doves className="absolute hidden w-12 opacity-70 sm:right-[11%] sm:top-[46%] sm:block" />
      <Bloom className="absolute hidden w-7 opacity-70 sm:left-[9%] sm:top-[58%] sm:block" />
      <Bloom className="absolute hidden w-8 opacity-70 sm:right-[8%] sm:top-[57%] sm:block" />
      <Daisy className="absolute hidden w-4 opacity-70 sm:left-[20%] sm:top-[57%] sm:block" />
    </div>
  );
}
