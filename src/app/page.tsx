import Navbar from "@/components/navigation/navbar";
import SectionNavigator from "@/components/interactions/section-navigator";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Expertise from "@/components/sections/expertise";
import Work from "@/components/sections/work";
import ClosingStatement from "@/components/sections/closing-statement";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <SectionNavigator />
      <Hero />
      <About />
      <Expertise />
      <Work />
      <ClosingStatement />
      <Contact />
      <Footer />
    </main>
  );
}