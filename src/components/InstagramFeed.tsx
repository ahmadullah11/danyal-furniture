import { site } from "../data/site";

const posts = [
  {
    src: "/images/instagram/post-1.jpg",
    alt: "Warm wooden bedroom with a double bed and bedside tables",
    position: "object-center",
  },
  {
    src: "/images/instagram/post-2.jpg",
    alt: "Dining table with upholstered chairs under warm pendant lights",
    position: "object-[58%_50%]",
  },
  {
    src: "/images/instagram/post-3.webp",
    alt: "Three high-back executive office chairs on display",
    position: "object-center",
  },
  {
    src: "/images/instagram/post-4.webp",
    alt: "Mustard fluted sofa set with a centre table in a modern living room",
    position: "object-center",
  },
  {
    src: "/images/instagram/post-5.png",
    alt: "White dining table with emerald green velvet chairs",
    position: "object-center",
  },
  {
    src: "/images/instagram/post-6.png",
    alt: "Light oak executive desk with a curved side panel",
    position: "object-center",
  },
];

function InstagramGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function InstagramFeed() {
  return (
    <section aria-labelledby="instagram-title" className="wrap mt-20 lg:mt-24">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.8rem] font-bold tracking-[0.16em] text-brass uppercase">Follow our work</p>
          <h2 id="instagram-title" className="mt-1 text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">
            Instagram Feed
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            New designs, finished orders and everyday moments from the factory.
          </p>
        </div>
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener"
          className="btn btn-line gap-2 self-start whitespace-nowrap sm:self-auto"
        >
          <InstagramGlyph />
          Follow on Instagram
        </a>
      </div>

      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {posts.map((post) => (
          <li key={post.src}>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener"
              aria-label={`${post.alt} — view on Instagram`}
              className="group relative block overflow-hidden rounded-[20px] border border-line bg-tint"
            >
              <img
                src={post.src}
                alt={post.alt}
                loading="lazy"
                width={600}
                height={600}
                className={`aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.06] ${post.position}`}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center bg-ink/45 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <InstagramGlyph className="size-7" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
