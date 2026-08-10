import { useCallback, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/cinematic/SmoothScroll";
import { Cursor } from "@/components/cursor/Cursor";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/navigation/Nav";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { WorldHorizontal } from "@/components/sections/WorldHorizontal";
import { GlobeSection } from "@/components/sections/GlobeSection";
import { Journeys } from "@/components/sections/Journeys";
import { Explorer } from "@/components/sections/Explorer";
import { Booking } from "@/components/sections/Booking";
import { Itinerary } from "@/components/sections/Itinerary";
import { Gallery } from "@/components/sections/Gallery";
import { Stories } from "@/components/sections/Stories";
import { Philosophy } from "@/components/sections/Philosophy";
import { Numbers } from "@/components/sections/Numbers";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCta } from "@/components/sections/FinalCta";



export default function Index() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <main className="bg-background">
      <Loader onDone={onDone} />
      <SmoothScroll />
      <Cursor />
      <Nav />
      <Hero ready={ready} />
      <Manifesto />
      <WorldHorizontal />
      <GlobeSection />
      <Journeys />
      <Explorer />
      <Booking />
      <Itinerary />
      <Gallery />
      <Stories />
      <Philosophy />
      <Numbers />
      <Testimonials />
      <FinalCta />
      <Toaster />
    </main>
  );
}
