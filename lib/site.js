// EDIT HERE: replace every sample detail before going live.
export const site = {
  phone: "+92 300 0000000",
  whatsapp: "923000000000", // digits only, starting 92
  address: "Your karkhana address, Karachi",
  timings: "Monday to Saturday, 10am to 8pm",
  minOrder: "[number] bedroom sets",
  leadTime: "[number] weeks per order",
  areas: ["Karachi", "[Add other cities you deliver to]"],
};
export const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// To add a photo: put it in public/photos and set img: "/photos/name.jpg"
const wood = "Sheesham, kikar, or MDF with veneer or laminate";
export const products = [
  { cat: "Bedroom sets", name: "Bedroom set", size: "King or queen bed, 2 side tables, dressing table", material: wood, img: "" },
  { cat: "Beds", name: "King bed", size: "6 × 6.5 ft", material: wood, img: "" },
  { cat: "Beds", name: "Full-wall bed", size: "Made to your wall", material: wood, img: "" },
  { cat: "Bedside tables", name: "Two-drawer bedside table", size: "18 × 16 × 22 in", material: wood, img: "" },
  { cat: "Dressing tables", name: "Dressing table with mirror", size: "36 × 18 × 72 in", material: wood, img: "" },
  { cat: "Room dividers", name: "Open-shelf divider", size: "4 × 7 ft, or to measure", material: wood, img: "" },
  { cat: "Almiras", name: "Three-door almira", size: "5 × 7 ft", material: wood, img: "" },
  { cat: "Almiras", name: "Full-wall almira", size: "Made to your wall", material: wood, img: "" },
];
export const projects = [
  { title: "Kitchen cabinets", type: "Kitchen", img: "" },
  { title: "Full-wall almira", type: "Almira", img: "" },
  { title: "Full-wall bed", type: "Bed", img: "" },
  { title: "Complete bedroom", type: "Full room", img: "" },
  { title: "Sliding-door almira", type: "Almira", img: "" },
  { title: "Kitchen with tall units", type: "Kitchen", img: "" },
];
