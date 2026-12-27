import { useState, type FormEvent } from "react";
import { Field, Stepper } from "../components/Field";
import { Icon } from "../components/Icon";
import { findProduct } from "../data/products";
import { emailLink, site, whatsappLink } from "../data/site";
import { useList } from "../lib/list";

export function ListPage() {
  const { items, update, remove, clear } = useList();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [place, setPlace] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  if (items.length === 0) {
    return (
      <div className="wrap pt-12 pb-24">
        <h1 className="text-[clamp(2.2rem,5vw,3.3rem)] text-brand">Your list is empty</h1>
        <p className="mt-3 max-w-lg text-[1.1rem] text-muted">
          Press Add to list on any piece you like. Then send us the whole list at once for a price.
        </p>
        <a href="#/shop" className="btn btn-gold mt-7">
          See all furniture
        </a>
      </div>
    );
  }

  const message = () =>
    [
      "Assalam o alaikum, I would like a price for:",
      "",
      ...items.map((item, i) => {
        const note = item.note.trim();
        return `${i + 1}. ${findProduct(item.slug)!.name} x ${item.quantity}${note ? ` (${note})` : ""}`;
      }),
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(place.trim() ? [`City or area: ${place.trim()}`] : []),
    ].join("\n");

  const valid = () => {
    const next = {
      name: name.trim() ? undefined : "Enter your name.",
      phone: phone.replace(/\D/g, "").length >= 10 ? undefined : "Enter your full phone number, like 0300 1234567.",
    };
    setErrors(next);
    const first = next.name ? "list-name" : next.phone ? "list-phone" : null;
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    window.open(whatsappLink(message()), "_blank", "noopener");
    setSent("whatsapp");
  };

  const sendEmail = () => {
    if (!valid()) return;
    window.location.href = emailLink("Furniture price request", message());
    setSent("email");
  };

  return (
    <div className="wrap pt-9 pb-20 lg:pt-12">
      <h1 className="text-[clamp(2.2rem,5vw,3.3rem)] text-brand">Your list</h1>
      <p className="mt-3 max-w-xl text-[1.1rem] text-muted">
        Add your size, polish or fabric to each piece, then send the list. We reply with a price.
      </p>

      <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {items.map((item) => {
              const product = findProduct(item.slug)!;
              return (
                <li key={item.slug} className="grid grid-cols-[92px_1fr] gap-4 py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <a href={`#/product/${product.slug}`} tabIndex={-1} aria-hidden="true">
                    <img src={product.image} alt="" className="w-full rounded-2xl border border-line" />
                  </a>
                  <div className="min-w-0">
                    <a
                      href={`#/product/${product.slug}`}
                      className="font-semibold underline-offset-4 hover:text-brand hover:underline"
                    >
                      {product.name}
                    </a>
                    <label htmlFor={`note-${item.slug}`} className="sr-only">
                      Size, polish or changes for {product.name}
                    </label>
                    <input
                      id={`note-${item.slug}`}
                      className="field mt-2.5"
                      value={item.note}
                      placeholder="Size, polish or changes"
                      onChange={(e) => update(item.slug, { note: e.target.value })}
                    />
                    <div className="mt-3 flex items-center justify-between">
                      <Stepper
                        value={item.quantity}
                        onChange={(quantity) => update(item.slug, { quantity })}
                        label={`How many: ${product.name}`}
                      />
                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => remove(item.slug)}
                        className="icon-btn text-muted hover:text-ink"
                      >
                        <Icon name="trash" className="size-5" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap justify-between gap-4">
            <a href="#/shop" className="link">
              Add more furniture
            </a>
            <button type="button" className="font-medium text-muted underline-offset-4 hover:underline" onClick={clear}>
              Clear list
            </button>
          </div>
        </div>

        <form noValidate onSubmit={submit} className="rounded-[28px] bg-tint p-6 sm:p-8">
          <h2 className="text-[1.6rem] text-brand">Send your list</h2>
          <div className="mt-5 space-y-4">
            <Field id="list-name" label="Your name" autoComplete="name" value={name} onChange={setName} error={errors.name} />
            <Field
              id="list-phone"
              label="Phone number"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={setPhone}
              error={errors.phone}
            />
            <Field
              id="list-place"
              label="City or area (optional)"
              autoComplete="address-level2"
              value={place}
              onChange={setPlace}
            />
          </div>
          <div className="mt-6 grid gap-3">
            <button type="submit" className="btn btn-gold">
              Send on WhatsApp
            </button>
            <button type="button" className="btn btn-line" onClick={sendEmail}>
              Send by email
            </button>
          </div>
          <p role="status" className="mt-4 text-[0.97rem] text-muted empty:hidden">
            {sent === "whatsapp" &&
              `WhatsApp should now be open with your list. Press send there to finish. If it did not open, call ${site.phoneDisplay}.`}
            {sent === "email" &&
              `Your email app should now be open with your list. Press send there to finish. If it did not open, call ${site.phoneDisplay}.`}
          </p>
        </form>
      </div>
    </div>
  );
}
