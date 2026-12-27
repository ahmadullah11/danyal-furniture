// Every contact detail on the website comes from this file.
export const site = {
  name: "Danyal",
  legalName: "Danyal Private Limited",
  phoneDisplay: "0343 9871089",
  phoneLink: "tel:+923439871089",
  whatsapp: "923439871089",
  email: "Danyalprivatelimited2017@gmail.com",
  address: "Opposite Walyat Wood, G.T. Road, Jhagra, Peshawar",
  addressLines: ["Opposite Walyat Wood", "G.T. Road, Jhagra", "Peshawar"],
  // Replace with your Facebook/Instagram profile link when ready.
  instagram: "https://www.instagram.com/",
};

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Walyat Wood, G.T. Road, Jhagra, Peshawar",
)}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject: string, body: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const helloMessage = "Assalam o alaikum, I have a question about your furniture.";

const pexels = (id: number, width: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const photos = {
  bedroom: pexels(15456211, 1400),
  living: pexels(8135267, 1400),
  dining: pexels(6908357, 1400),
  workshop: pexels(313776, 1300),
  bench: pexels(40729959, 1100),
  carving: pexels(4611337, 1100),
};
