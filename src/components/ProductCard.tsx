import type { Product } from "../data/products";
import { whatsappLink } from "../data/site";
import { useList } from "../lib/list";

export const priceMessage = (product: Product, quantity = 1, note = "") =>
  [
    `Assalam o alaikum, I would like a price for: ${product.name} x ${quantity}.`,
    note.trim() && `Details: ${note.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

export function ProductCard({ product }: { product: Product }) {
  const { add } = useList();
  return (
    <li className="flex list-none flex-col">
      <a href={`#/product/${product.slug}`} className="group block rounded-[20px]">
        <span className="relative block overflow-hidden rounded-[20px] border border-line bg-white transition-colors group-hover:border-brand">
          <img
            src={product.image}
            alt={product.alt}
            width={860}
            height={860}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {product.isNew && (
            <span className="absolute top-3 left-3 rounded-full bg-gold px-2.5 py-1 text-[0.72rem] leading-none font-bold tracking-wider text-ink uppercase shadow-sm">
              New
            </span>
          )}
        </span>
        <h3 className="mt-3.5 font-body text-[1.06rem] leading-snug font-semibold group-hover:text-brand">
          {product.name}
        </h3>
      </a>
      <p className="mt-0.5 mb-3.5 text-[0.97rem] leading-snug text-muted">{product.short}</p>
      <div className="mt-auto grid gap-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        <button type="button" className="btn btn-line btn-sm" onClick={() => add(product.slug)}>
          Add to list
          <span className="sr-only">: {product.name}</span>
        </button>
        <a href={whatsappLink(priceMessage(product))} target="_blank" rel="noopener" className="btn btn-gold btn-sm">
          Ask price
          <span className="sr-only"> of {product.name} on WhatsApp</span>
        </a>
      </div>
    </li>
  );
}
