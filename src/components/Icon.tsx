const paths = {
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "m6 6 12 12M18 6 6 18",
  search: "M17.5 11a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM20 20l-4.3-4.3",
  list: "M9 5H6.5A1.5 1.5 0 0 0 5 6.5v13A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 17.5 5H15M9 3.5h6v3H9zM9 11.5h6M9 15.5h6",
  whatsapp:
    "M3.5 20.5l1.3-4.4a8.6 8.6 0 1 1 3.2 3.2l-4.5 1.2ZM9 8.2c.3-.5.9-.5 1.2 0l.9 1.9-.8 1c.8 1.6 2 2.7 3.6 3.4l.9-1 1.9.9c.3.2.3 1.1-.4 1.7-.8.7-2 .8-3.9-.1-2.2-1.1-3.9-3-4.5-4.9-.3-1.2.4-2.3 1.1-2.9Z",
  phone:
    "M6.2 3.8h2.6l1.5 4-2 1.5a12 12 0 0 0 6.4 6.4l1.5-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.2 6a2 2 0 0 1 2-2.2Z",
  mail: "M4 6h16v12.5H4zM4.3 6.4 12 12.6l7.7-6.2",
  pin: "M12 21s-6.8-6-6.8-11.2a6.8 6.8 0 0 1 13.6 0C18.8 15 12 21 12 21ZM14.4 9.8a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0Z",
  factory: "M3.5 20.5V10l5.5 3.5V10l5.5 3.5V4.5h5v16zM8 17h1.5M12.5 17H14",
  price: "M12.6 3.8H20v7.4l-8.6 8.6a1.6 1.6 0 0 1-2.3 0L4 14.7a1.6 1.6 0 0 1 0-2.3zM16.6 8.2a.9.9 0 1 1-1.8 0 .9.9 0 0 1 1.8 0Z",
  ruler: "m4 15.5 11.5-11.5L20 8.5 8.5 20zM7.2 12.3l1.8 1.8M10 9.5l2.6 2.6M12.8 6.7l1.8 1.8",
  minus: "M6 12h12",
  plus: "M6 12h12M12 6v12",
  trash: "M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7",
  arrow: "M5 12h14M13 6l6 6-6 6",
  left: "m14.5 6-6 6 6 6",
  right: "m9.5 6 6 6-6 6",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
