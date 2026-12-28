import { useCallback, useState } from "react";
import { CursorGlow, Preloader, ScrollBar } from "./components/ui";
import { About, Hero, Marquee, Nav } from "./components/TopSections";
import {
  CTA,
  Footer,
  Pricing,
  Process,
  Services,
  Showcase,
  StandOut,
  Work,
} from "./components/BottomSections";

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  return (
    <div className="grain relative min-h-screen bg-ink font-body text-white">
      <Preloader onDone={done} />
      <ScrollBar />
      <CursorGlow />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Services />
        <Showcase />
        <StandOut />
        <Work />
        <Process />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
