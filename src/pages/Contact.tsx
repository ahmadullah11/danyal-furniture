import { useState, type FormEvent, type ReactNode } from "react";
import { Field } from "../components/Field";
import { Icon, type IconName } from "../components/Icon";
import { emailLink, helloMessage, mapsLink, site, whatsappLink } from "../data/site";

export function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const text = () => `Assalam o alaikum, my name is ${name.trim()}.\n\n${message.trim()}`;

  const valid = () => {
    const next = {
      name: name.trim() ? undefined : "Enter your name.",
      message: message.trim() ? undefined : "Write what you need, even a few words.",
    };
    setErrors(next);
    const first = next.name ? "contact-name" : next.message ? "contact-message" : null;
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!valid()) return;
    window.open(whatsappLink(text()), "_blank", "noopener");
    setSent(true);
  };

  const sendEmail = () => {
    if (!valid()) return;
    window.location.href = emailLink("Question about furniture", text());
    setSent(true);
  };

  return (
    <div className="wrap pt-9 pb-20 lg:pt-12 lg:pb-24">
      <h1 className="text-[clamp(2.2rem,5vw,3.3rem)] text-brand">Contact us</h1>
      <p className="mt-3 max-w-xl text-[1.1rem] text-muted">
        WhatsApp is best for photos and sizes. For anything else, call or visit the factory.
      </p>

      <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <ul className="divide-y divide-line border-y border-line">
          <Row icon="phone" title="Call">
            <a href={site.phoneLink} className="link">
              {site.phoneDisplay}
            </a>
          </Row>
          <Row icon="whatsapp" title="WhatsApp">
            <a href={whatsappLink(helloMessage)} target="_blank" rel="noopener" className="link">
              Start a chat
            </a>
          </Row>
          <Row icon="mail" title="Email">
            <a href={`mailto:${site.email}`} className="link [overflow-wrap:anywhere]">
              {site.email}
            </a>
          </Row>
          <Row icon="pin" title="Factory">
            <address className="not-italic">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={mapsLink} target="_blank" rel="noopener" className="link mt-2 inline-block">
              Get directions
            </a>
          </Row>
        </ul>

        <form noValidate onSubmit={submit} className="rounded-[28px] bg-tint p-6 sm:p-9">
          <h2 className="text-[1.7rem] text-brand">Send a message</h2>
          <div className="mt-5 space-y-4">
            <Field
              id="contact-name"
              label="Your name"
              autoComplete="name"
              value={name}
              onChange={setName}
              error={errors.name}
            />
            <Field
              id="contact-message"
              label="What do you need?"
              rows={5}
              value={message}
              onChange={setMessage}
              error={errors.message}
              placeholder="For example: a bed and wardrobe for a 12 x 14 ft room"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" className="btn btn-gold">
              Send on WhatsApp
            </button>
            <button type="button" className="btn btn-line" onClick={sendEmail}>
              Send by email
            </button>
          </div>
          <p role="status" className="mt-4 text-[0.97rem] text-muted empty:hidden">
            {sent && `Your message should now be open in WhatsApp or your email app. Press send there to finish.`}
          </p>
        </form>
      </div>
    </div>
  );
}

function Row({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 py-5">
      <Icon name={icon} className="mt-0.5 size-7 text-brass" />
      <div className="min-w-0">
        <h2 className="font-body text-[1.06rem] font-semibold">{title}</h2>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
