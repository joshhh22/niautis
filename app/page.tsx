import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Members from "@/components/sections/Members";
import FeaturedGame from "@/components/sections/FeaturedGame";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Members />
      <FeaturedGame />
      <Gallery />
      <Footer />
    </main>
  );
}