import { HeroSlider } from "../components/HeroSlider";
import { Icon, type IconName } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { RingField, StepRing } from "../components/Rings";
import { categories, products, type CategoryId } from "../data/products";
import { helloMessage, mapsLink, photos, site, whatsappLink } from "../data/site";

const promises: { icon: IconName; title: string; text: string }[] = [
  { icon: "factory", title: "Straight from the factory", text: "G.T. Road, Jhagra" },
  { icon: "price", title: "Price before you order", text: "By WhatsApp or phone" },
  { icon: "ruler", title: "Tell us your size", text: "We quote for your room" },
  { icon: "whatsapp", title: "WhatsApp help", text: "Ask before you order" },
];

const tiles: Record<CategoryId, { slug: string; bg: string }> = {
  bedroom: { slug: "dressing-table", bg: "bg-maple" },
  "living-room": { slug: "lounge-chair", bg: "bg-tint" },
  "dining-office": { slug: "executive-desk", bg: "bg-rosewood" },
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
              Beds, sofas, dining sets and office furniture from our own factory on G.T. Road, Jhagra. Pick the pieces
              you like and ask us for a price on WhatsApp.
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

      <section aria-label="Shop by room" className="wrap mt-12 grid gap-5 md:grid-cols-3 md:gap-6 lg:mt-14">
        {categories.map((c) => {
          const product = products.find((p) => p.slug === tiles[c.id].slug)!;
          return (
            <a
              key={c.id}
              href={`#/shop/${c.id}`}
              className={`group grid grid-cols-[1.15fr_1fr] items-center gap-3 overflow-hidden rounded-[28px] p-6 md:flex md:flex-col md:items-stretch md:gap-0 md:p-7 lg:p-8 ${tiles[c.id].bg}`}
            >
              <div>
                <h2 className="text-[clamp(1.45rem,2.4vw,1.95rem)]">{c.tileTitle}</h2>
                <p className="mt-1.5 leading-snug text-ink/75 md:leading-normal">{c.summary}</p>
                <p className="mt-3 leading-snug">
                  <span className="link font-bold group-hover:decoration-brand">{c.cta}</span>
                </p>
              </div>
              <img
                src={product.image}
                alt=""
                loading="lazy"
                width={860}
                height={860}
                className="aspect-square w-full scale-[1.12] md:mt-auto md:-mb-6 object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.17]"
              />
            </a>
          );
        })}
      </section>

      {categories.map((c) => (
        <section key={c.id} aria-labelledby={`shelf-${c.id}`} className="wrap mt-16 lg:mt-20">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id={`shelf-${c.id}`} className="text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">
              {c.name}
            </h2>
            <a href={`#/shop/${c.id}`} className="link whitespace-nowrap">
              View all
              <span className="sr-only"> {c.name} furniture</span>
            </a>
          </div>
          <ul className="shelf">
            {products
              .filter((p) => p.category === c.id)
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

      <section className="relative overflow-hidden bg-brand text-white">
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
