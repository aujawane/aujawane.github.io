import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { OffTheClock } from "@/components/home/off-the-clock";
import { About, Education, Experience, ImpactBand, Work } from "@/components/home/sections";

export default function Home() {
  return (
    <div className="page">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Hero />
      <main>
        <About />
        <ImpactBand />
        <Work />
        <Experience />
        <Education />
        <OffTheClock />
        <Contact />
      </main>
    </div>
  );
}
