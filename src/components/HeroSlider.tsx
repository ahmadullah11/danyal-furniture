import { useEffect, useRef, useState } from "react";
import { photos } from "../data/site";
import { slicePolygon } from "../lib/rings";
import { Icon } from "./Icon";
import { HeroRings } from "./Rings";

const slides = [
  {
    src: photos.dining,
    alt: "Long wooden dining table with chairs",
    href: "#/shop/dining-office",
    label: "See dining and office furniture",
    position: "66% 50%",
    zoom: "",
  },
  {
    src: photos.bedroom,
    alt: "Wooden double bed in a bright bedroom",
    href: "#/shop/bedroom",
    label: "See bedroom furniture",
    position: "92% 50%",
    zoom: "",
  },
  {
    src: photos.living,
    alt: "Buttoned velvet sofa set in a living room",
    href: "#/shop/living-room",
    label: "See living room furniture",
    position: "24% 50%",
    zoom: "origin-[42%_88%] scale-[1.28]",
  },
];

const slice = slicePolygon();

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
  );
  const [holding, setHolding] = useState(false);
  const touchX = useRef<number | null>(null);

  const show = (i: number) => setIndex((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused || holding) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, holding, index]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Furniture by room"
      className="mx-auto w-full max-w-[540px]"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
    >
      <div className="relative mx-auto aspect-square w-[86%]">
        <HeroRings />
        <div
          className="absolute inset-0 touch-pan-y overflow-hidden bg-brand/15"
          style={{ clipPath: slice }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const moved = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(moved) > 40) show(index + (moved < 0 ? 1 : -1));
          }}
        >
          <div className="slides flex h-full" style={{ transform: `translateX(-${index * 100}%)` }}>
            {slides.map((slide, i) => (
              <a
                key={slide.href}
                href={slide.href}
                aria-label={slide.label}
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
                className="h-full w-full shrink-0 overflow-hidden"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className={`h-full w-full object-cover ${slide.zoom}`}
                  style={{ objectPosition: slide.position }}
                  fetchPriority={i === 0 ? "high" : "low"}
                  draggable={false}
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-7 flex items-center justify-center gap-1.5">
        <SliderButton label="Previous photo" onClick={() => show(index - 1)}>
          <Icon name="left" className="size-5" />
        </SliderButton>
        {slides.map((slide, i) => (
          <button
            key={slide.href}
            type="button"
            aria-label={`Show photo ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            onClick={() => show(i)}
            className="grid h-11 min-w-9 place-items-center rounded-full px-1"
          >
            <span
              className={`h-3 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-brand" : "w-3 bg-brand/30"
              }`}
            />
          </button>
        ))}
        <SliderButton label="Next photo" onClick={() => show(index + 1)}>
          <Icon name="right" className="size-5" />
        </SliderButton>
        <SliderButton label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M6 3.5v13l11-6.5z" /> : <path d="M5 3.5h3.5v13H5zM11.5 3.5H15v13h-3.5z" />}
          </svg>
        </SliderButton>
      </div>
    </div>
  );
}

function SliderButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full bg-white text-brand shadow-[0_3px_12px_rgb(10_43_38/0.14)] transition-colors hover:bg-brand hover:text-white"
    >
      {children}
    </button>
  );
}
