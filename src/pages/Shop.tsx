import { ProductCard } from "../components/ProductCard";
import { categories, findCategory, products } from "../data/products";
import { site, whatsappLink } from "../data/site";

export function Shop({
  categoryId,
  newArrivals,
  query,
}: {
  categoryId?: string;
  newArrivals?: boolean;
  query: string;
}) {
  const category = categoryId ? findCategory(categoryId) : undefined;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  const results = products.filter((p) => {
    if (newArrivals && !p.isNew) return false;
    if (category && p.category !== category.id) return false;
    const text = `${p.name} ${p.short} ${p.description} ${findCategory(p.category)?.name}`.toLowerCase();
    return words.every((w) => text.includes(w.replace(/s$/, "")));
  });

  const activeId = category?.id ?? (newArrivals ? "new-arrivals" : undefined);
  const title = query ? `Results for “${query}”` : (category?.name ?? (newArrivals ? "New Arrivals" : "All furniture"));
  const pills = [
    { href: "#/shop", label: "All", on: !activeId && !query },
    { href: "#/shop/new-arrivals", label: "New Arrivals", on: activeId === "new-arrivals" },
    ...categories.map((c) => ({ href: `#/shop/${c.id}`, label: c.name, on: c.id === activeId })),
  ];

  return (
    <div className="wrap pt-9 pb-20 lg:pt-12">
      <h1 className="text-[clamp(2.2rem,5vw,3.3rem)] text-brand">{title}</h1>
      <p className="mt-3 max-w-xl text-[1.1rem] text-muted">
        {newArrivals
          ? "The latest pieces added to our collection. Every one can be made in your size, wood and fabric."
          : "Every piece can be priced in your size, polish and fabric. Add what you like to your list and send it to us."}
      </p>

      <nav
        aria-label="Collections"
        className="mx-[calc(var(--gutter)*-1)] mt-7 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]"
      >
        <ul className="flex gap-2 py-1">
          {pills.map((pill) => (
            <li key={pill.href}>
              <a
                href={pill.href}
                aria-current={pill.on ? "page" : undefined}
                className={`block rounded-full border-[1.5px] px-4.5 py-2 font-medium whitespace-nowrap transition-colors ${
                  pill.on ? "border-ink bg-ink text-white" : "border-line hover:border-brand"
                }`}
              >
                {pill.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {results.length > 0 ? (
        <>
          <p className="mt-6 mb-5 text-[0.97rem] text-muted">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-7 md:gap-y-11">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </ul>
        </>
      ) : (
        <div className="mt-10 rounded-[28px] bg-maple p-8 sm:p-10">
          <h2 className="text-2xl">Nothing here matches “{query}”</h2>
          <p className="mt-2 max-w-lg text-ink/80">
            Try a shorter word such as bed, sofa or table. Or tell us what you need and we will let you know if we can
            make it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Assalam o alaikum, I am looking for: ${query}`)}
              target="_blank"
              rel="noopener"
              className="btn"
            >
              Ask on WhatsApp
            </a>
            <a href="#/shop" className="btn btn-line">
              See all furniture
            </a>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <aside className="mt-16 flex flex-col gap-6 rounded-[28px] bg-tint p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] text-brand">Have another design in mind?</h2>
            <p className="mt-2 max-w-xl text-muted">
              Send us a photo or a sketch on WhatsApp with the size you need, and ask us about it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink("Assalam o alaikum, I have a design I would like you to look at.")}
              target="_blank"
              rel="noopener"
              className="btn btn-gold"
            >
              Send a photo
            </a>
            <a href={site.phoneLink} className="btn btn-line">
              Call {site.phoneDisplay}
            </a>
          </div>
        </aside>
      )}
    </div>
  );
}
