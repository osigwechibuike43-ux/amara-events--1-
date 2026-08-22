import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { IntroExperience } from "../components/intro/IntroExperience";
import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { CultureSection } from "../components/sections/CultureSection";
import { FeaturedEvents } from "../components/sections/FeaturedEvents";
import { Hero } from "../components/sections/Hero";
import { Journal } from "../components/sections/Journal";
import { Process } from "../components/sections/Process";
import { Services } from "../components/sections/Services";
import { Stats } from "../components/sections/Stats";
import { Testimonials } from "../components/sections/Testimonials";
import { WeddingShowcase } from "../components/sections/WeddingShowcase";

export function HomePage() {
  return (
    <div className="bg-ivory">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ivory focus:px-4 focus:py-2 focus:font-sans focus:text-sm"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <FeaturedEvents />
        <WeddingShowcase />
        <CultureSection />
        <Process />
        <Stats />
        <Testimonials />
        <Journal />
        <Contact />
      </main>

      <Footer />

      <IntroExperience />
    </div>
  );
}
