import About from "@/src/components/sections/About";
import Featured from "@/src/components/sections/Featured";
import Contact from "@/src/components/sections/Contact";
import Hero from "@/src/components/sections/Hero";

export default function Home() {
  return (
    <section>
      <Hero />
      <About />
      <Featured />
      <Contact />
    </section>
  );
}
