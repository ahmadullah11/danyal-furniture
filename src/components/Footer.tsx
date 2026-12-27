import { categories } from "../data/products";
import { mapsLink, site } from "../data/site";
import { Logo } from "./Rings";

const linkClass = "text-white/80 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-24 text-white sm:pb-10">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.6fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-white/80">
            Office, home and study furniture, made at our factory in Jhagra, Peshawar.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-xl">Furniture</h2>
          <ul className="space-y-2">
            <li>
              <a href="#/shop/new-arrivals" className={linkClass}>
                New Arrivals
              </a>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`#/shop/${c.id}`} className={linkClass}>
                  {c.name}
                </a>
              </li>
            ))}
            <li>
              <a href="#/shop" className={linkClass}>
                All furniture
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-xl">Help</h2>
          <ul className="space-y-2">
            <li>
              <a href="#/about" className={linkClass}>
                About us
              </a>
            </li>
            <li>
              <a href="#/contact" className={linkClass}>
                Contact
              </a>
            </li>
            <li>
              <a href="#/list" className={linkClass}>
                Your list
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-xl">Contact</h2>
          <ul className="space-y-2">
            <li>
              <a href={site.phoneLink} className={linkClass}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={mapsLink} target="_blank" rel="noopener" className={linkClass}>
                {site.address}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-14 border-t border-white/15 pt-6 text-[0.93rem] text-white/70">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
