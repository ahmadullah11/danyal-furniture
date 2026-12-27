// Sample reviews so the section is ready to show.
// Replace the names, areas and quotes with real customer feedback before launch.
export type Testimonial = {
  name: string;
  area: string;
  piece: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Ayesha & Hamza",
    area: "Hayatabad, Peshawar",
    piece: "Bedroom set",
    rating: 5,
    quote:
      "We ordered a carved bed and a matching dressing table for our new room. The polish was exactly the shade we asked for, and they shared photos before packing. The whole set feels solid.",
  },
  {
    name: "Fawad Khan",
    area: "University Town, Peshawar",
    piece: "Office furniture",
    rating: 5,
    quote:
      "Our office needed five work tables and a manager's desk. Danyal measured the rooms, suggested the layout and delivered on the promised day. Good finish and fair pricing.",
  },
  {
    name: "Sadaf Ahmad",
    area: "Gulberg, Peshawar",
    piece: "Study furniture",
    rating: 5,
    quote:
      "I wanted a study table and shelf to fit a small corner for my son. They suggested a taller shelf instead of a wide one, and it fits perfectly. Very helpful on WhatsApp throughout.",
  },
];
