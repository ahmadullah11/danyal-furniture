import { useState } from "react";
import { Field, Stepper } from "../components/Field";
import { priceMessage, ProductCard } from "../components/ProductCard";
import { findCategory, products, type Product } from "../data/products";
import { whatsappLink } from "../data/site";
import { useList } from "../lib/list";

export function ProductPage({ product }: { product: Product }) {
  const { add } = useList();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const category = findCategory(product.category)!;
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const more = products.find((p) => p.category !== product.category)!;

  return (
    <div className="wrap pt-6 pb-20 lg:pt-8">
      <nav aria-label="Breadcrumb" className="mb-5 text-[0.95rem] text-muted">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <a href="#/shop" className="underline-offset-4 hover:underline">
              All furniture
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a href={`#/shop/${category.id}`} className="underline-offset-4 hover:underline">
              {category.name}
            </a>
          </li>
        </ol>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <img
          src={product.image}
          alt={product.alt}
          width={860}
          height={860}
          className="w-full rounded-[24px] border border-line"
        />

        <div>
          <h1 className="text-[clamp(2rem,3.8vw,2.9rem)] text-brand">{product.name}</h1>
          <p className="mt-3 text-[1.1rem] text-muted">{product.description}</p>

          <div className="mt-7 rounded-[20px] bg-tint p-6">
            <h2 className="font-body text-[1.06rem] font-semibold">For an exact price, tell us:</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-brass">
              {product.tellUs.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <Field
              id="note"
              label="Size, polish or changes"
              rows={3}
              value={note}
              onChange={setNote}
              placeholder={product.notePlaceholder}
            />
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="font-semibold">How many</span>
            <Stepper value={quantity} onChange={setQuantity} label="How many" />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappLink(priceMessage(product, quantity, note))}
              target="_blank"
              rel="noopener"
              className="btn btn-gold"
            >
              Ask price on WhatsApp
            </a>
            <button type="button" className="btn btn-line" onClick={() => add(product.slug, quantity, note.trim())}>
              Add to list
            </button>
          </div>
          <p className="mt-4 text-[0.97rem] text-muted">
            The photo shows the style. Size, wood, polish and fabric are agreed with you before the order.
          </p>
        </div>
      </div>

      <section aria-labelledby="related" className="mt-16 lg:mt-20">
        <h2 id="related" className="mb-5 text-[clamp(1.6rem,3vw,2.1rem)] text-brand">
          Goes well with
        </h2>
        <ul className="shelf">
          {[...related, more].slice(0, 3).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </ul>
      </section>
    </div>
  );
}
