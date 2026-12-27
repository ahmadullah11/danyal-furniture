import { HeroSlider } from "../components/HeroSlider";
import { Icon, type IconName } from "../components/Icon";
import { InstagramFeed } from "../components/InstagramFeed";
import { ProductCard } from "../components/ProductCard";
import { RingField, StepRing } from "../components/Rings";
import { Testimonials } from "../components/Testimonials";
import { categories, newArrivals, products, type CategoryId } from "../data/products";
import { helloMessage, mapsLink, photos, site, whatsappLink } from "../data/site";

const promises: { icon: IconName; title: string; text: string }[] = [
  { icon: "factory", title: "Straight from the factory", text: "G.T. Road, Jhagra" },
  { icon: "price", title: "Price before you order", text: "By WhatsApp or phone" },
  { icon: "ruler", title: "Tell us your size", text: "We quote for your room" },
  { icon: "whatsapp", title: "WhatsApp help", text: "Ask before you order" },
];

const categoryArt: Record<CategoryId, { src: string; position: string }> = {
  office: { src: "/images/categories/office.jpg", position: "object-[82%_50%]" },
  home: { src: "/images/categories/home.jpg", position: "object-[58%_50%]" },
  study: { src: "/images/categories/study.jpg", position: "object-[80%_50%]" },
};

const steps = [
  {
    title: "Choose your pieces",
    text: "Add furniture to your list, or press Ask price on a single piece.",
  },
  {
    title: "Send us your list",
    text: "Write your size, polish and fabric. The list goes to us on WhatsApp or email.",
  },
  {
    title: "We reply with a price",
    text: "Agree the price, the details and the delivery with us before any work starts.",
  },
];

export function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-tint">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-8 lg:py-16">
          <div className="relative z-10">
            <h1 className="text-[clamp(2.55rem,5.6vw,4.4rem)] leading-[1.06] text-brand">
              Furniture made in&nbsp;Peshawar.
            </h1>
            <p className="mt-6 max-w-[31rem] text-[1.17rem] text-muted">
              Office, home and study furniture from our own factory on G.T. Road, Jhagra. Pick the pieces you like and
              ask us for a price on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#/shop" className="btn btn-gold">
                See all furniture
              </a>
              <a href={whatsappLink(helloMessage)} target="_blank" rel="noopener" className="btn btn-line bg-tint">
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <HeroSlider />
        </div>
      </section>

      <ul className="wrap grid gap-x-7 gap-y-5 border-b border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <li key={p.title} className="flex items-center gap-3.5">
            <Icon name={p.icon} className="size-8 text-brass" />
            <p className="leading-snug">
              <strong className="block font-semibold">{p.title}</strong>
              <span className="text-[0.95rem] text-muted">{p.text}</span>
            </p>
          </li>
        ))}
      </ul>

      <section aria-label="Shop by category" className="wrap mt-12 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-14">
        {categories.map((c) => {
          const art = categoryArt[c.id];
          return (
            <a
              key={c.id}
              href={`#/shop/${c.id}`}
              className="group relative isolate block overflow-hidden rounded-[28px] bg-ink text-white"
            >
              <img
                src={art.src}
                alt=""
                loading="lazy"
                width={1200}
                height={461}
                className={`aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${art.position}`}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 block p-6 lg:p-7">
                <span className="block font-display text-[clamp(1.55rem,2.4vw,2rem)] leading-tight">{c.name}</span>
                <span className="mt-1.5 block text-[0.97rem] leading-snug text-white/85">{c.summary}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.97rem] font-semibold text-gold">
                  Shop now
                  <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </a>
          );
        })}
      </section>

      <section aria-labelledby="new-arrivals" className="wrap mt-16 lg:mt-20">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.8rem] font-bold tracking-[0.16em] text-brass uppercase">Just arrived</p>
            <h2 id="new-arrivals" className="mt-1 text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">
              New Arrivals
            </h2>
          </div>
          <a href="#/shop/new-arrivals" className="link whitespace-nowrap">
            View all
            <span className="sr-only"> new arrivals</span>
          </a>
        </div>
        <ul className="shelf shelf-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </ul>
      </section>

      {categories.map((c) => (
        <section key={c.id} aria-labelledby={`shelf-${c.id}`} className="wrap mt-16 lg:mt-20">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id={`shelf-${c.id}`} className="text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">
              {c.name}
            </h2>
            <a href={`#/shop/${c.id}`} className="link whitespace-nowrap">
              View all
              <span className="sr-only"> {c.name}</span>
            </a>
          </div>
          <ul className="shelf">
            {products
              .filter((p) => p.category === c.id && !p.isNew)
              .slice(0, 3)
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </ul>
        </section>
      ))}

      <section className="mt-20 bg-tint py-16 lg:mt-24 lg:py-20">
        <div className="wrap">
          <h2 className="text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">How ordering works</h2>
          <ol className="mt-8 grid gap-9 md:grid-cols-3 md:gap-7">
            {steps.map((step, i) => (
              <li key={step.title}>
                <StepRing number={i + 1} />
                <h3 className="mt-4 text-[1.35rem]">{step.title}</h3>
                <p className="mt-2 max-w-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />
      <InstagramFeed />

      <section className="relative mt-20 overflow-hidden bg-brand text-white lg:mt-24">
        <RingField className="-top-1/3 -left-40 w-[900px] text-white/10" />
        <div className="wrap relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.1rem)]">See the work before you&nbsp;buy.</h2>
            <p className="mt-5 max-w-lg text-[1.13rem] text-white/85">
              The factory is on G.T. Road in Jhagra, opposite Walyat Wood. Look at the timber, sit on the sofa and talk
              to us about your room. Call first so we are ready for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={mapsLink} target="_blank" rel="noopener" className="btn btn-gold">
                Get directions
              </a>
              <a href={site.phoneLink} className="btn btn-ghost">
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
          <img
            src={photos.workshop}
            alt="Carpenter planing a wooden panel on a workbench"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[28px] bg-ink/40 object-cover"
          />
        </div>
      </section>
    </>
  );
}
