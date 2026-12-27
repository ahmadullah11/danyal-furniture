import { ringPath, ringRadii } from "../lib/rings";

const HERO_RINGS = ringRadii(50.6, 132).map((radius, i) => {
  const bark = i < 5;
  return {
    d: ringPath(radius, 1, bark ? [0.08, 0, 0.55, 0.3, 0.86][i] : (i * 0.38) % 1),
    bark,
    width: bark ? [1.15, 0.32, 0.6, 0.28, 0.42][i] : i % 4 === 0 ? 0.42 : 0.2,
    length: bark ? [0.8, 1, 0.66, 0.92, 0.5][i] : 1,
    opacity: bark ? 1 : Math.max(0.07, 0.42 - i * 0.017),
  };
});

/** Rings that grow outward from the hero photo. The photo box is 100 units wide. */
export function HeroRings() {
  return (
    <svg
      viewBox="-134 -134 268 268"
      aria-hidden="true"
      className="grow pointer-events-none absolute top-1/2 left-1/2 w-[268%] max-w-none -translate-x-1/2 -translate-y-1/2"
    >
      {HERO_RINGS.map((ring, i) => (
        <path
          key={i}
          d={ring.d}
          pathLength={1}
          fill="none"
          stroke={ring.bark ? "var(--color-brass)" : "var(--color-brand)"}
          strokeWidth={ring.width}
          strokeLinecap="round"
          strokeOpacity={ring.opacity}
          strokeDasharray={`${ring.length} 1`}
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}

const FIELD = ringRadii(6, 100, 23).map((r) => ringPath(r, 1.6));

/** Quiet ring texture for dark panels. */
export function RingField({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-104 -104 208 208" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {FIELD.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={i % 4 === 0 ? 0.6 : 0.28} />
      ))}
    </svg>
  );
}

const STEP_OUTER = ringPath(26, 1.4);
const STEP_INNER = ringPath(21.5, 1.4);

export function StepRing({ number }: { number: number }) {
  return (
    <span className="relative grid size-16 place-items-center font-display text-2xl text-brand">
      <svg viewBox="-29 -29 58 58" aria-hidden="true" className="absolute inset-0">
        <path d={STEP_OUTER} fill="#fff" stroke="var(--color-brass)" strokeWidth={2.6} />
        <path d={STEP_INNER} fill="none" stroke="var(--color-brass)" strokeWidth={0.8} />
      </svg>
      <span className="relative">{number}</span>
    </span>
  );
}

const MARK = [20.5, 13.6, 7.2].map((r) => ringPath(r, 1.7));

export function LogoMark({ className = "size-11", light = false }: { className?: string; light?: boolean }) {
  const main = light ? "#fff" : "var(--color-brand)";
  return (
    <svg viewBox="-24 -24 48 48" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={MARK[0]} fill="none" stroke={main} strokeWidth={4.2} />
      <path d={MARK[1]} fill="none" stroke="var(--color-gold)" strokeWidth={2.6} />
      <path d={MARK[2]} fill="none" stroke={main} strokeWidth={2.2} />
      <circle r={2} fill="var(--color-gold)" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark light={light} />
      <span className="leading-none">
        <span className={`block font-display text-[1.7rem] leading-none ${light ? "text-white" : "text-brand"}`}>
          Danyal
        </span>
        <span className={`mt-1 block text-[0.78rem] leading-none font-medium ${light ? "text-white/75" : "text-muted"}`}>
          Private Limited
        </span>
      </span>
    </span>
  );
}
