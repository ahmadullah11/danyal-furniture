import { testimonials } from "../data/testimonials";

const avatarTones = ["bg-brand", "bg-brass", "bg-ink"];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-gold-deep" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={`size-4 ${i < rating ? "" : "opacity-25"}`}>
          <path
            fill="currentColor"
            d="M10 1.8l2.5 5.1 5.6.8-4.1 4 1 5.6L10 14.6l-5 2.7 1-5.6-4.1-4 5.6-.8z"
          />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="mt-20 bg-maple py-16 lg:mt-24 lg:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.8rem] font-bold tracking-[0.16em] text-brass uppercase">Client Testimonials</p>
            <h2 id="testimonials-title" className="mt-1 text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">
              What our customers say
            </h2>
          </div>
          <p className="max-w-sm text-muted sm:text-right">
            Families and offices across Peshawar who trusted us with their furniture.
          </p>
        </div>

        <ul className="mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className="flex flex-col rounded-[24px] border border-ink/5 bg-white p-6 shadow-[0_10px_30px_rgb(10_43_38/0.06)] sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <Stars rating={t.rating} />
                <span className="rounded-full bg-tint px-3 py-1 text-[0.8rem] leading-none font-semibold text-brand">
                  {t.piece}
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-[1.03rem] leading-relaxed text-ink/85">
                “{t.quote}”
              </blockquote>
              <footer className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`grid size-11 shrink-0 place-items-center rounded-full font-display text-[0.95rem] text-white ${avatarTones[i % avatarTones.length]}`}
                >
                  {initials(t.name)}
                </span>
                <div className="min-w-0">
                  <p className="leading-snug font-semibold">{t.name}</p>
                  <p className="text-[0.9rem] leading-snug text-muted">{t.area}</p>
                </div>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
