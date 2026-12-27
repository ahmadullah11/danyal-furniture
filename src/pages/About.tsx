import { categories, products } from "../data/products";
import { mapsLink, photos, site } from "../data/site";

export function About() {
  return (
    <>
      <section className="bg-tint">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-[clamp(2.3rem,5vw,3.6rem)] text-brand">A furniture factory on G.T.&nbsp;Road.</h1>
            <p className="mt-5 max-w-xl text-[1.13rem] text-muted">
              {site.legalName} makes furniture for homes and offices in Jhagra, Peshawar. You deal with the factory
              directly, from the first question to the finished piece.
            </p>
          </div>
          <img
            src={photos.bench}
            alt="Carpenter assembling a small wooden table in a workshop"
            className="aspect-[4/3] w-full rounded-[28px] bg-brand/15 object-cover"
          />
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-20">
        <h2 className="text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">What we make</h2>
        <dl className="divide-y divide-line border-y border-line">
          {categories.map((c) => (
            <div key={c.id} className="grid gap-1 py-6 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt>
                <a href={`#/shop/${c.id}`} className="link text-[1.1rem]">
                  {c.name}
                </a>
              </dt>
              <dd className="text-muted">
                {products
                  .filter((p) => p.category === c.id)
                  .map((p) => p.name)
                  .join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid items-center gap-10 pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-24">
        <img
          src={photos.carving}
          alt="Close view of flowers carved into dark polished wood"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-[28px] bg-brand/15 object-cover"
        />
        <div>
          <h2 className="text-[clamp(1.7rem,3.2vw,2.35rem)] text-brand">Come and talk to us</h2>
          <p className="mt-4 max-w-lg text-[1.08rem] text-muted">
            Bring your room size, a photo of a design you like, or just an idea. We will go through the wood, the polish
            and the price with you.
          </p>
          <p className="mt-4 max-w-lg text-[1.08rem] font-medium">{site.address}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={mapsLink} target="_blank" rel="noopener" className="btn btn-gold">
              Get directions
            </a>
            <a href="#/contact" className="btn btn-line">
              Contact us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
