import { useEffect } from "react";
import { helloMessage, whatsappLink } from "../data/site";
import { useList } from "../lib/list";
import { Icon } from "./Icon";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(helloMessage)}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_rgb(10_43_38/0.3)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}

export function Toast() {
  const { lastAdded, dismiss } = useList();

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(dismiss, 5000);
    return () => window.clearTimeout(timer);
  }, [lastAdded, dismiss]);

  return (
    <div role="status" aria-live="polite" className="fixed inset-x-4 bottom-4 z-50 sm:right-auto sm:left-6 sm:bottom-6">
      {lastAdded && (
        <div
          key={lastAdded.key}
          className="toast flex items-center gap-3 rounded-2xl bg-ink py-2.5 pr-2 pl-5 text-white shadow-[0_18px_40px_rgb(10_43_38/0.35)]"
        >
          <p className="flex-1 leading-snug sm:pr-3">{lastAdded.name} added to your list</p>
          <a href="#/list" className="btn btn-gold btn-sm whitespace-nowrap" onClick={dismiss}>
            View list
          </a>
          <button
            type="button"
            aria-label="Close"
            onClick={dismiss}
            className="grid size-11 place-items-center rounded-full hover:bg-white/10"
          >
            <Icon name="close" className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
