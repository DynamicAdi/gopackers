import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import kerala from "@/assets/kerala.jpg";
import ladakh from "@/assets/ladakh.jpg";
import meghalaya from "@/assets/meghalaya.jpg";

export const stories = [
  {
    index: "01",
    title: ["We Left", "Before", "Sunrise."],
    place: "Kashmir",
    date: "October 2026",
    image: story1,
    text: "Four in the morning, one thermos between six people, and a road that disappeared into fog after twenty metres.",
  },
  {
    index: "02",
    title: ["The Night", "The Desert", "Went Quiet."],
    place: "Rajasthan",
    date: "December 2026",
    image: story2,
    text: "No generator, no signal. Just a fire, a folk singer from Barmer and a sky with too many stars to look at politely.",
  },
  {
    index: "03",
    title: ["A Boat", "Instead Of", "A Bed."],
    place: "Kerala",
    date: "January 2027",
    image: kerala,
    text: "We slept on water for two nights and woke both times to the sound of someone else's oar.",
  },
  {
    index: "04",
    title: ["Walking", "Into The", "Clouds."],
    place: "Meghalaya",
    date: "March 2027",
    image: meghalaya,
    text: "Three thousand steps down, three thousand back up, and a bridge that a village has been growing since 1830.",
  },
];

export const galleryImages = [
  { src: gallery1, alt: "Still turquoise lake below dark mountains at dawn", size: "wide" as const },
  { src: gallery2, alt: "Portrait of an elderly man in a turban in warm side light", size: "tall" as const },
  { src: gallery3, alt: "Sunrise light through the window of a moving train", size: "wide" as const },
  { src: gallery4, alt: "Prayer flags against a clear mountain sky", size: "tall" as const },
  { src: ladakh, alt: "Monastery on a cliff edge in the high desert", size: "tall" as const },
  { src: story2, alt: "Campfire and tents beneath a field of stars", size: "wide" as const },
];

export const testimonials = [
  {
    index: "01",
    quote: ["The Best", "Trip We've", "Ever Taken."],
    name: "Rahul & Priya",
    detail: "Rajasthan / 2026",
    image: testimonial1,
  },
  {
    index: "02",
    quote: ["Nobody", "Rushed Us.", "Not Once."],
    name: "Ananya D.",
    detail: "Kerala / 2026",
    image: gallery1,
  },
  {
    index: "03",
    quote: ["I Came Back", "A Slightly", "Different Person."],
    name: "Marcus L.",
    detail: "Ladakh / 2027",
    image: ladakh,
  },
];

export const stats = [
  { value: 24, suffix: "+", label: "Destinations" },
  { value: 120, suffix: "+", label: "Journeys" },
  { value: 8500, suffix: "+", label: "Travellers" },
  { value: 4.9, suffix: "", label: "Average Rating" },
];