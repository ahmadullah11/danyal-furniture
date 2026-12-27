import armchair from "../assets/products/armchair.webp";
import bed from "../assets/products/bed.webp";
import bookcase from "../assets/products/bookcase.webp";
import centretable from "../assets/products/centretable.webp";
import desk from "../assets/products/desk.webp";
import dining from "../assets/products/dining.webp";
import dresser from "../assets/products/dresser.webp";
import sofa from "../assets/products/sofa.webp";
import wardrobe from "../assets/products/wardrobe.webp";

export type CategoryId = "office" | "home" | "study";

export type Category = {
  id: CategoryId;
  name: string;
  summary: string;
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
  /** Shown in the New Arrivals shelf on the home page. */
  isNew?: boolean;
};

export const categories: Category[] = [
  {
    id: "office",
    name: "Office Furniture",
    summary: "Executive tables, ergonomic chairs and storage for a productive workspace.",
  },
  {
    id: "home",
    name: "Home Furniture",
    summary: "Beds, wardrobes, sofas and dining sets for every room at home.",
  },
  {
    id: "study",
    name: "Study Furniture",
    summary: "Study tables, floor shelves and chairs for a focused workspace.",
  },
];

export const products: Product[] = [
  // ---------- Office furniture ----------
  {
    slug: "bloom-executive-table",
    name: "Bloom executive table",
    category: "office",
    image: "/images/products/bloom-executive-table.png",
    alt: "Rounded dark oak executive desk with a black leather writing pad in a wood-panelled office",
    short: "Rounded top, pedestal storage, dark oak",
    description:
      "A statement executive table with a rounded top, a cylindrical leg at one end and a storage pedestal at the other. Shown in a dark oak finish with a black writing pad; we make it to your size and polish.",
    tellUs: ["Length and width", "Wood and polish colour", "Which side for the pedestal", "Cable holes or drawers"],
    notePlaceholder: "For example: 7 x 3.5 ft, dark oak polish, pedestal on the right",
    isNew: true,
  },
  {
    slug: "titan-pro-executive-chair",
    name: "Titan Pro executive chair",
    category: "office",
    image: "/images/products/titan-pro-executive-chair.png",
    alt: "Black high-back mesh executive office chair with a headrest and adjustable armrests",
    short: "High-back mesh, headrest, adjustable arms",
    description:
      "A high-back executive chair with a breathable mesh back, adjustable headrest and armrests, and a five-star wheeled base. Shown in black.",
    tellUs: ["How many chairs", "Mesh or fabric back", "Colour"],
    notePlaceholder: "For example: 2 chairs, black mesh, with headrest",
  },
  {
    slug: "executive-desk",
    name: "Executive desk",
    category: "office",
    image: desk,
    alt: "Wooden executive desk with six drawers and a green writing surface",
    short: "Six drawers, inset writing surface",
    description:
      "An office desk with three drawers on each side, a panelled front and an inset writing surface.",
    tellUs: ["Length and depth", "How many desks", "Locks and cable holes, if needed"],
    notePlaceholder: "For example: 5 x 2.5 ft, locks on the top drawers",
  },
  {
    slug: "versa-executive-table",
    name: "Versa executive table",
    category: "office",
    image: "/images/products/versa-executive-table.png",
    alt: "Light oak executive desk with a curved side panel and a beige office chair",
    short: "Shaped top, curved panel, side rack",
    description:
      "An executive table with a shaped top, a curved side panel and a solid side rack for files or a plant. Shown in a light oak finish with a beige chair.",
    tellUs: ["Length and width", "Wood and polish colour", "Left or right side rack", "Drawer unit, if needed"],
    notePlaceholder: "For example: 6 x 3 ft, light oak, rack on the left",
  },
  {
    slug: "optimus-executive-table",
    name: "Optimus executive table",
    category: "office",
    image: "/images/products/optimus-executive-table.png",
    alt: "Dark walnut L-shaped executive desk with a low side return in a bright office",
    short: "L-shaped top, low side rack",
    description:
      "A dark walnut executive table with a return on one side, giving you extra surface for papers and a low rack for files or a plant.",
    tellUs: ["Length of both sides", "Wood and polish colour", "Left or right return"],
    notePlaceholder: "For example: 6 ft front plus 4 ft return, dark walnut polish",
  },

  // ---------- Home furniture ----------
  {
    slug: "dynamo-sofa",
    name: "Dynamo single-seat sofa",
    category: "home",
    image: "/images/products/dynamo-sofa.jpg",
    alt: "Black buttoned leatherette single-seat sofa with wooden legs",
    short: "Buttoned back, black leatherette",
    description:
      "A single-seat sofa with a buttoned back and seat, padded arms and a solid wood frame under black leatherette.",
    tellUs: ["How many seats", "Leatherette or fabric colour", "Wood polish for the legs"],
    notePlaceholder: "For example: 2 single seats in black leatherette",
    isNew: true,
  },
  {
    slug: "carved-double-bed",
    name: "Carved double bed",
    category: "home",
    image: bed,
    alt: "Double bed with a tall carved wooden headboard and turned corner posts",
    short: "Tall carved headboard, turned posts",
    description:
      "A double bed with a tall headboard carved in a floral pattern, four turned corner posts and a carved panel along the foot rail.",
    tellUs: ["Mattress size", "Polish colour", "Whether you want side tables to match"],
    notePlaceholder: "For example: 6 x 6.5 ft mattress, dark polish, two side tables",
  },
  {
    slug: "miraj-sofa-set",
    name: "Miraj sofa set",
    category: "home",
    image: "/images/products/miraj-sofa-set.webp",
    alt: "Mustard yellow fluted sofa set with armchairs and a centre table in a modern living room",
    short: "Fluted arms, mustard fabric",
    description:
      "A sculpted sofa set with fluted arms and back, shown in mustard fabric with a low centre table. Tell us your room size and we will suggest the seats.",
    tellUs: ["Number of seats, or a full set", "Fabric and colour", "Room size", "Whether you need a centre table"],
    notePlaceholder: "For example: 3+1+1 set, mustard fabric, matching centre table",
    isNew: true,
  },
  {
    slug: "three-door-wardrobe",
    name: "Three-door wardrobe",
    category: "home",
    image: wardrobe,
    alt: "Three-door wooden wardrobe with panelled doors and two drawers",
    short: "Panelled doors, two lower drawers",
    description:
      "A free-standing almari with three panelled doors, two wide drawers underneath and a moulded top.",
    tellUs: ["Width and height of the wall", "Number of doors", "How much hanging space and how many shelves"],
    notePlaceholder: "For example: 7 ft high, 5 ft wide, half hanging and half shelves",
  },
  {
    slug: "carved-three-seat-sofa",
    name: "Carved three-seat sofa",
    category: "home",
    image: sofa,
    alt: "Three-seat sofa with carved wooden frame and green velvet cushions",
    short: "Carved wooden frame, velvet cushions",
    description:
      "A three-seat sofa with a carved wooden frame, scrolled arms and buttoned velvet cushions.",
    tellUs: ["Number of seats, or a full set", "Fabric and colour", "Room size, if you are not sure what fits"],
    notePlaceholder: "For example: 3+2+1 set in maroon velvet",
  },
  {
    slug: "smart-dining-set",
    name: "Smart dining set",
    category: "home",
    image: "/images/products/smart-dining-set.png",
    alt: "Dining table with a white top and emerald green velvet chairs",
    short: "White top, emerald velvet chairs",
    description:
      "A bright dining table with a white top and slim tapered legs, paired with high-back upholstered chairs in emerald velvet. We can make it for four, six or more.",
    tellUs: ["Number of seats", "Table length and width", "Chair fabric and colour", "Top colour and edge shape"],
    notePlaceholder: "For example: 6 chairs, emerald green velvet, 6 ft table",
  },
  {
    slug: "dressing-table",
    name: "Dressing table with stool",
    category: "home",
    image: dresser,
    alt: "Wooden dressing table with arched carved mirror and a cushioned stool",
    short: "Arched mirror, drawers, matching stool",
    description:
      "A dressing table with an arched mirror in a carved frame, small drawers for jewellery, larger drawers below and a cushioned stool.",
    tellUs: ["Width you have for it", "Polish colour", "Fabric colour for the stool"],
    notePlaceholder: "For example: 4 ft wide, polish to match my bed",
  },
  {
    slug: "six-seat-dining-set",
    name: "Six-seat dining set",
    category: "home",
    image: dining,
    alt: "Wooden dining table with six matching high-back chairs",
    short: "Table with six cushioned chairs",
    description:
      "A rectangular dining table with turned legs and six high-back chairs with cushioned seats.",
    tellUs: ["Number of chairs", "Size of the dining room", "Seat fabric and colour"],
    notePlaceholder: "For example: eight chairs, cream seats, glass top",
  },
  {
    slug: "jali-centre-table",
    name: "Jali centre table",
    category: "home",
    image: centretable,
    alt: "Rectangular wooden centre table with lattice carving and a lower shelf",
    short: "Lattice border, lower shelf",
    description:
      "A rectangular centre table with a jali lattice border under the top and a full shelf below for books and trays.",
    tellUs: ["Length and width", "Whether you want a glass top", "Side tables to match, if needed"],
    notePlaceholder: "For example: 4 x 2 ft with glass top, plus two side tables",
  },
  {
    slug: "lounge-chair",
    name: "High-back lounge chair",
    category: "home",
    image: armchair,
    alt: "High-back lounge chair with open wooden arms and mustard cushions",
    short: "Open wooden arms, deep cushions",
    description:
      "A single lounge chair with a high back, open curved arms and thick seat and back cushions.",
    tellUs: ["How many chairs", "Fabric and colour", "Polish colour"],
    notePlaceholder: "For example: a pair, grey fabric, natural polish",
  },

  // ---------- Study furniture ----------
  {
    slug: "smart-study-table",
    name: "Smart study table",
    category: "study",
    image: "/images/products/smart-study-table.png",
    alt: "Pale wood study table with tapered solid legs on a white background",
    short: "Pale wood top, tapered legs",
    description:
      "A clean-lined study table with a pale wood top and tapered solid legs. Pair it with a shelf or drawer unit to suit your corner.",
    tellUs: ["Length, width and height", "Wood and polish colour", "Whether you need drawers or a shelf"],
    notePlaceholder: "For example: 4 ft wide, pale oak, one drawer on the right",
    isNew: true,
  },
  {
    slug: "bookcase-cabinet",
    name: "Bookcase with cupboard",
    category: "study",
    image: bookcase,
    alt: "Tall wooden bookcase with open shelves above a two-door cupboard",
    short: "Four open shelves, two-door cupboard",
    description:
      "A tall bookcase with four open shelves and a two-door cupboard underneath for files or books.",
    tellUs: ["Height and width", "Open shelves or glass doors", "How many units"],
    notePlaceholder: "For example: 7 ft high with glass doors on top",
  },
  {
    slug: "quad-floor-shelf",
    name: "Quad floor shelf",
    category: "study",
    image: "/images/products/quad-floor-shelf.png",
    alt: "Tall tree-shaped floor shelf in walnut and grey wood",
    short: "Tree-style shelves, small footprint",
    description:
      "A tall floor shelf with angled branches that hold books and plants in very little floor space.",
    tellUs: ["Height and width you have", "Wood and polish colour", "How many shelves"],
    notePlaceholder: "For example: 6 ft high, walnut finish with grey shelves",
  },
  {
    slug: "freedom-study-table",
    name: "Freedom study table",
    category: "study",
    image: "/images/products/freedom-study-table.jpg",
    alt: "Two-tone study table with three wooden drawers and black cross metal legs",
    short: "Three drawers, cross metal legs",
    description:
      "A slim two-tone study table with three timber drawers, a black top and black cross metal legs.",
    tellUs: ["Length and width", "Drawer wood and polish colour", "Top and leg colour", "Whether you need cable holes"],
    notePlaceholder: "For example: 5 ft long, walnut drawers, black frame",
  },
  {
    slug: "acclaim-study-chair",
    name: "Acclaim study chair",
    category: "study",
    image: "/images/products/acclaim-study-chair.jpg",
    alt: "Pink channel-stitched upholstered study chair with a chrome swivel base",
    short: "Channel-stitched back, swivel base",
    description:
      "An upholstered swivel study chair with a tall channel-stitched back, padded seat and a chrome five-star base.",
    tellUs: ["How many chairs", "Fabric and colour", "Height you need"],
    notePlaceholder: "For example: 2 chairs in teal fabric, chrome base",
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const findCategory = (id: string) => categories.find((c) => c.id === id);
export const newArrivals = products.filter((p) => p.isNew);
