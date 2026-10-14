import Featured from "@/src/components/sections/Featured";
import Contact from "@/src/components/sections/Contact";
import Hero from "@/src/components/sections/Hero";
import Skills from "@/src/components/sections/Skills";

export default function Home() {
  return (
    <section>
      <Hero />
      <hr className="h-px text-[#424754]" />
      <Skills />
      <hr className="h-px text-[#424754]" />
      <Featured />
      <hr className="h-px text-[#424754]" />
      <Contact />
    </section>
  );
}
