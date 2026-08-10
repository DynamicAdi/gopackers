import ladakh from "@/assets/ladakh.jpg";
import kashmir from "@/assets/kashmir.jpg";
import rajasthan from "@/assets/rajasthan.jpg";
import meghalaya from "@/assets/meghalaya.jpg";
import kerala from "@/assets/kerala.jpg";
import goa from "@/assets/goa.jpg";

export type Destination = {
  id: string;
  name: string;
  region: string;
  tagline: string;
  duration: string;
  days: number;
  season: string;
  months: string[];
  from: number;
  style: string;
  lat: number;
  lon: number;
  image: string;
};

export const destinations: Destination[] = [
  {
    id: "ladakh",
    name: "Ladakh",
    region: "India / Himalaya",
    tagline: "The land above the clouds",
    duration: "07 — 09 Days",
    days: 8,
    season: "June — September",
    months: ["June", "July", "August", "September"],
    from: 42000,
    style: "Expedition",
    lat: 34.15,
    lon: 77.57,
    image: ladakh,
  },
  {
    id: "kashmir",
    name: "Kashmir",
    region: "India / Valley",
    tagline: "Water, wood and silence",
    duration: "05 — 07 Days",
    days: 6,
    season: "April — October",
    months: ["April", "May", "September", "October"],
    from: 34000,
    style: "Slow Travel",
    lat: 34.08,
    lon: 74.8,
    image: kashmir,
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    region: "India / Desert",
    tagline: "The land of stories",
    duration: "05 — 08 Days",
    days: 7,
    season: "October — March",
    months: ["October", "November", "December", "January", "February", "March"],
    from: 38000,
    style: "Private",
    lat: 26.91,
    lon: 75.79,
    image: rajasthan,
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    region: "India / North East",
    tagline: "Where the clouds live",
    duration: "06 Days",
    days: 6,
    season: "October — April",
    months: ["October", "November", "December", "March", "April"],
    from: 31000,
    style: "Expedition",
    lat: 25.57,
    lon: 91.88,
    image: meghalaya,
  },
  {
    id: "kerala",
    name: "Kerala",
    region: "India / Backwaters",
    tagline: "A country of slow water",
    duration: "05 — 07 Days",
    days: 6,
    season: "September — March",
    months: ["September", "October", "November", "December", "January"],
    from: 29000,
    style: "Slow Travel",
    lat: 9.93,
    lon: 76.27,
    image: kerala,
  },
  {
    id: "goa",
    name: "Goa",
    region: "India / Coast",
    tagline: "Empty mornings, long light",
    duration: "04 — 05 Days",
    days: 4,
    season: "November — February",
    months: ["November", "December", "January", "February"],
    from: 22000,
    style: "Private",
    lat: 15.3,
    lon: 74.09,
    image: goa,
  },
];

export const travelStyles = ["Expedition", "Slow Travel", "Private"];
export const durations = [
  { label: "04 — 05 Days", min: 0, max: 5 },
  { label: "05 — 08 Days", min: 5, max: 8 },
  { label: "08 Days +", min: 8, max: 99 },
];
export const budgets = [
  { label: "₹20K — ₹35K", min: 0, max: 35000 },
  { label: "₹35K — ₹60K", min: 35000, max: 60000 },
];
export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];