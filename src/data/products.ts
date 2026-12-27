import armchair from "../assets/products/armchair.webp";
import bed from "../assets/products/bed.webp";
import bookcase from "../assets/products/bookcase.webp";
import centretable from "../assets/products/centretable.webp";
import desk from "../assets/products/desk.webp";
import dining from "../assets/products/dining.webp";
import dresser from "../assets/products/dresser.webp";
import sofa from "../assets/products/sofa.webp";
import wardrobe from "../assets/products/wardrobe.webp";

export type CategoryId = "bedroom" | "living-room" | "dining-office";

export type Category = {
  id: CategoryId;
  name: string;
  tileTitle: string;
  summary: string;
  cta: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  image: string;
  alt: string;
  short: string;
  description: string;
  /** What the customer should tell the factory to get an exact price. */
  tellUs: string[];
  notePlaceholder: string;
};

export const categories: Category[] = [
  {
    id: "bedroom",
    name: "Bedroom",
    tileTitle: "For the bedroom",
    summary: "Beds, wardrobes and dressing tables",
    cta: "See bedroom",
  },
  {
    id: "living-room",
    name: "Living room",
    tileTitle: "For the living room",
    summary: "Sofas, chairs and centre tables",
    cta: "See living room",
  },
  {
    id: "dining-office",
    name: "Dining and office",
    tileTitle: "For dining and office",
    summary: "Dining sets, desks and bookcases",
    cta: "See dining and office",
  },
];

export const products: Product[] = [
  {
    slug: "carved-double-bed",
    name: "Carved double bed",
    category: "bedroom",
    image: bed,
    alt: "Double bed with a tall carved wooden headboard and turned corner posts",
    short: "Tall carved headboard, turned posts",
    description:
      "A double bed with a tall headboard carved in a floral pattern, four turned corner posts and a carved panel along the foot rail.",
    tellUs: ["Mattress size", "Polish colour", "Whether you want side tables to match"],
    notePlaceholder: "For example: 6 x 6.5 ft mattress, dark polish, two side tables",
  },
  {
    slug: "three-door-wardrobe",
    name: "Three-door wardrobe",
    category: "bedroom",
    image: wardrobe,
    alt: "Three-door wooden wardrobe with panelled doors and two drawers",
    short: "Panelled doors, two lower drawers",
    description:
      "A free-standing almari with three panelled doors, two wide drawers underneath and a moulded top.",
    tellUs: ["Width and height of the wall", "Number of doors", "How much hanging space and how many shelves"],
    notePlaceholder: "For example: 7 ft high, 5 ft wide, half hanging and half shelves",
  },
  {
    slug: "dressing-table",
    name: "Dressing table with stool",
    category: "bedroom",
    image: dresser,
    alt: "Wooden dressing table with arched carved mirror and a cushioned stool",
    short: "Arched mirror, drawers, matching stool",
    description:
      "A dressing table with an arched mirror in a carved frame, small drawers for jewellery, larger drawers below and a cushioned stool.",
    tellUs: ["Width you have for it", "Polish colour", "Fabric colour for the stool"],
    notePlaceholder: "For example: 4 ft wide, polish to match my bed",
  },
  {
    slug: "carved-three-seat-sofa",
    name: "Carved three-seat sofa",
    category: "living-room",
    image: sofa,
    alt: "Three-seat sofa with carved wooden frame and green velvet cushions",
    short: "Carved wooden frame, velvet cushions",
    description:
      "A three-seat sofa with a carved wooden frame, scrolled arms and buttoned velvet cushions.",
    tellUs: ["Number of seats, or a full set", "Fabric and colour", "Room size, if you are not sure what fits"],
    notePlaceholder: "For example: 3+2+1 set in maroon velvet",
  },
  {
    slug: "lounge-chair",
    name: "High-back lounge chair",
    category: "living-room",
    image: armchair,
    alt: "High-back lounge chair with open wooden arms and mustard cushions",
    short: "Open wooden arms, deep cushions",
    description:
      "A single lounge chair with a high back, open curved arms and thick seat and back cushions.",
    tellUs: ["How many chairs", "Fabric and colour", "Polish colour"],
    notePlaceholder: "For example: a pair, grey fabric, natural polish",
  },
  {
    slug: "jali-centre-table",
    name: "Jali centre table",
    category: "living-room",
    image: centretable,
    alt: "Rectangular wooden centre table with lattice carving and a lower shelf",
    short: "Lattice border, lower shelf",
    description:
      "A rectangular centre table with a jali lattice border under the top and a full shelf below for books and trays.",
    tellUs: ["Length and width", "Whether you want a glass top", "Side tables to match, if needed"],
    notePlaceholder: "For example: 4 x 2 ft with glass top, plus two side tables",
  },
  {
    slug: "six-seat-dining-set",
    name: "Six-seat dining set",
    category: "dining-office",
    image: dining,
    alt: "Wooden dining table with six matching high-back chairs",
    short: "Table with six cushioned chairs",
    description:
      "A rectangular dining table with turned legs and six high-back chairs with cushioned seats.",
    tellUs: ["Number of chairs", "Size of the dining room", "Seat fabric and colour"],
    notePlaceholder: "For example: eight chairs, cream seats, glass top",
  },
  {
    slug: "executive-desk",
    name: "Executive desk",
    category: "dining-office",
    image: desk,
    alt: "Wooden executive desk with six drawers and a green writing surface",
    short: "Six drawers, inset writing surface",
    description:
      "An office desk with three drawers on each side, a panelled front and an inset writing surface.",
    tellUs: ["Length and depth", "How many desks", "Locks and cable holes, if needed"],
    notePlaceholder: "For example: 5 x 2.5 ft, locks on the top drawers",
  },
  {
    slug: "bookcase-cabinet",
    name: "Bookcase with cupboard",
    category: "dining-office",
    image: bookcase,
    alt: "Tall wooden bookcase with open shelves above a two-door cupboard",
    short: "Four open shelves, two-door cupboard",
    description:
      "A tall bookcase with four open shelves and a two-door cupboard underneath for files or crockery.",
    tellUs: ["Height and width", "Open shelves or glass doors", "How many units"],
    notePlaceholder: "For example: 7 ft high with glass doors on top",
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const findCategory = (id: string) => categories.find((c) => c.id === id);
