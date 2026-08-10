import ladakh from "@/assets/ladakh.jpg";
import kashmir from "@/assets/kashmir.jpg";
import rajasthan from "@/assets/rajasthan.jpg";
import meghalaya from "@/assets/meghalaya.jpg";
import kerala from "@/assets/kerala.jpg";
import goa from "@/assets/goa.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

export type Journey = {
  index: string;
  title: string[];
  route: string;
  length: string;
  price: string;
  image: string;
  note: string;
};

export const journeys: Journey[] = [
  {
    index: "01",
    title: ["Himalayan", "Escape"],
    route: "Leh → Nubra → Pangong",
    length: "08 Days / 07 Nights",
    price: "From ₹42,000",
    image: ladakh,
    note: "High passes, cold rivers, thin air and longer silences.",
  },
  {
    index: "02",
    title: ["Valley", "Of Water"],
    route: "Srinagar → Gulmarg → Pahalgam",
    length: "06 Days / 05 Nights",
    price: "From ₹34,000",
    image: kashmir,
    note: "Mornings on the lake before the mist decides to leave.",
  },
  {
    index: "03",
    title: ["Desert", "Chapters"],
    route: "Jaipur → Jodhpur → Jaisalmer",
    length: "07 Days / 06 Nights",
    price: "From ₹38,000",
    image: rajasthan,
    note: "Forts at first light, dunes at last light, nothing in between.",
  },
  {
    index: "04",
    title: ["Cloud", "Country"],
    route: "Shillong → Cherrapunji → Dawki",
    length: "06 Days / 05 Nights",
    price: "From ₹31,000",
    image: meghalaya,
    note: "Root bridges grown across a gorge over two hundred years.",
  },
  {
    index: "05",
    title: ["Slow", "Water"],
    route: "Kochi → Alleppey → Munnar",
    length: "06 Days / 05 Nights",
    price: "From ₹29,000",
    image: kerala,
    note: "A journey measured in current, not kilometres.",
  },
  {
    index: "06",
    title: ["Long", "Coast"],
    route: "Panjim → Palolem → Agonda",
    length: "04 Days / 03 Nights",
    price: "From ₹22,000",
    image: goa,
    note: "Empty sand, borrowed motorcycles, nothing scheduled.",
  },
];

export const itinerary = [
  {
    day: "Day 01",
    title: ["Arrive.", "Leh."],
    image: ladakh,
    text: "Land at 3,500m. Do nothing on purpose. Tea on a rooftop while the body catches up with the altitude.",
  },
  {
    day: "Day 02",
    title: ["The Road", "To Nubra."],
    image: gallery1,
    text: "Over Khardung La and down into a cold desert of dunes, twin-humped camels and river crossings.",
  },
  {
    day: "Day 03",
    title: ["Pangong", "At Dawn."],
    image: kashmir,
    text: "Leave before sunrise. Watch a lake change colour four times in ninety minutes.",
  },
  {
    day: "Day 04",
    title: ["Back", "The Long Way."],
    image: rajasthan,
    text: "A slower route home through villages where the road is also the main street.",
  },
];