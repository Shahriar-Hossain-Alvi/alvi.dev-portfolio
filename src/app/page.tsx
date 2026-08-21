import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import About from "@/src/components/sections/About";
import Featured from "@/src/components/sections/Featured";
import Contact from "@/src/components/sections/Contact";
import Hero from "@/src/components/sections/Hero";

export default function Home() {
  return (
    <section>
      <Navbar />

      <section className="mt-12">
        <Hero />
        <About />
        <Featured />
        <Contact />
      </section>
      <Footer />
    </section>
  );
}
