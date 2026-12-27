import { useEffect, useRef, useState, type FormEvent } from "react";
import { categories } from "../data/products";
import { site } from "../data/site";
import { useList } from "../lib/list";
import { go, type Route } from "../lib/router";
import { Icon } from "./Icon";
import { Logo } from "./Rings";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop/new-arrivals", label: "New Arrivals" },
  ...categories.map((c) => ({ href: `/shop/${c.id}`, label: c.name })),
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function Header({ route }: { route: Route }) {
  const { count } = useList();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [route]);

  useEffect(() => {
    if (searchOpen) input.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, searchOpen]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = term.trim();
    go(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    setSearchOpen(false);
  };

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-[0.9rem] leading-snug font-medium text-white">
        Factory on G.T. Road, Jhagra, Peshawar.{" "}
        <a href={site.phoneLink} className="font-semibold whitespace-nowrap text-gold hover:underline">
          Call {site.phoneDisplay}
        </a>
      </p>

      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="wrap flex min-h-[76px] items-center gap-2 nav:min-h-[84px] nav:gap-3">
          <button
            type="button"
            className="icon-btn -ml-2.5 nav:hidden"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>

          <a href="#/" aria-label="Danyal Private Limited, home" className="rounded-lg">
            <Logo />
          </a>

          <nav
            id="main-menu"
            aria-label="Main menu"
            className={`${
              menuOpen ? "block" : "hidden"
            } absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-b border-line bg-white shadow-[0_18px_40px_rgb(10_43_38/0.14)] nav:static nav:mx-auto nav:block nav:max-h-none nav:overflow-visible nav:border-0 nav:shadow-none`}
          >
            <ul className="wrap py-3 nav:flex nav:w-auto nav:items-center nav:gap-0.5 nav:px-0 nav:py-0">
              {links.map((link) => {
                const current = route.path === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={`#${link.href}`}
                      aria-current={current ? "page" : undefined}
                      className={`block rounded-full px-3 py-3 text-[0.95rem] font-medium whitespace-nowrap transition-colors nav:py-2 ${
                        current ? "bg-tint text-brand" : "hover:bg-tint hover:text-brand"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex nav:ml-0">
            <button
              type="button"
              className="icon-btn"
              aria-expanded={searchOpen}
              aria-controls="site-search"
              aria-label={searchOpen ? "Close search" : "Search furniture"}
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((o) => !o);
              }}
            >
              <Icon name={searchOpen ? "close" : "search"} />
            </button>
            <a
              href="#/list"
              aria-label={`Your list, ${count} ${count === 1 ? "piece" : "pieces"}`}
              className="flex h-[46px] items-center gap-2 rounded-full px-[11px] font-medium transition-colors hover:bg-tint nav:px-4"
            >
              <span className="relative">
                <Icon name="list" />
                {count > 0 && (
                  <span className="absolute -top-2 -right-2.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs leading-none font-bold text-ink">
                    {count}
                  </span>
                )}
              </span>
              <span className={`hidden whitespace-nowrap nav:inline ${count > 0 ? "ml-2" : ""}`}>Your list</span>
            </a>
          </div>
        </div>

        <div id="site-search" hidden={!searchOpen} className="border-t border-line py-3.5">
          <form role="search" onSubmit={submit} className="wrap flex gap-2.5">
            <label htmlFor="search-input" className="sr-only">
              Search furniture
            </label>
            <input
              ref={input}
              id="search-input"
              type="search"
              className="field flex-1"
              placeholder="Bed, sofa, desk..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            <button type="submit" className="btn">
              Search
            </button>
          </form>
        </div>
      </header>
    </>
  );
}
