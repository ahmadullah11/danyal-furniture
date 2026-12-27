import { useEffect, useRef } from "react";
import { Toast, WhatsAppFloat } from "./components/Floating";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { findCategory, findProduct } from "./data/products";
import { site } from "./data/site";
import { ListProvider } from "./lib/list";
import { useRoute, type Route } from "./lib/router";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { ListPage } from "./pages/ListPage";
import { ProductPage } from "./pages/ProductPage";
import { Shop } from "./pages/Shop";

function resolve({ parts, query }: Route) {
  const [section, id] = parts;

  if (!section) return { title: "", page: <Home /> };

  if (section === "shop" && id === "new-arrivals") {
    const q = query.get("q")?.trim() ?? "";
    return { title: "New Arrivals", page: <Shop newArrivals query={q} /> };
  }

  if (section === "shop" && (!id || findCategory(id))) {
    const q = query.get("q")?.trim() ?? "";
    return {
      title: id ? `${findCategory(id)!.name} furniture` : "All furniture",
      page: <Shop categoryId={id} query={q} />,
    };
  }

  if (section === "product" && id) {
    const product = findProduct(id);
    if (product) return { title: product.name, page: <ProductPage key={product.slug} product={product} /> };
  }

  if (section === "list") return { title: "Your list", page: <ListPage /> };
  if (section === "about") return { title: "About us", page: <About /> };
  if (section === "contact") return { title: "Contact", page: <Contact /> };

  return { title: "Page not found", page: <NotFound /> };
}

function NotFound() {
  return (
    <div className="wrap pt-12 pb-24">
      <h1 className="text-[clamp(2.2rem,5vw,3.3rem)] text-brand">This page does not exist</h1>
      <p className="mt-3 text-[1.1rem] text-muted">The link may be old. All our furniture is on one page.</p>
      <a href="#/shop" className="btn btn-gold mt-7">
        See all furniture
      </a>
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const { title, page } = resolve(route);

  useEffect(() => {
    document.title = title ? `${title} | ${site.legalName}` : `${site.legalName} | Furniture made in Peshawar`;
  }, [title]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [route]);

  return (
    <ListProvider>
      <button
        type="button"
        onClick={() => main.current?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:font-semibold"
      >
        Skip to content
      </button>
      <Header route={route} />
      <main ref={main} tabIndex={-1} className="min-h-[50vh]">
        {page}
      </main>
      <Footer />
      <WhatsAppFloat />
      <Toast />
    </ListProvider>
  );
}
