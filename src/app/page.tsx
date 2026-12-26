import Featured from "@/src/components/sections/Featured";
import Contact from "@/src/components/sections/Contact";
import Hero from "@/src/components/sections/Hero";
import Skills from "@/src/components/sections/Skills";
import { About, Blog, DebugLog, Education, VideoResume } from "@/src/components/sections/Extras";

export default function Home() {
  return (
    <section>
      <Hero />
      <hr className="h-px text-[#424754]" />
      <About />
      <VideoResume />
      <Skills />
      <Education />
      <hr className="h-px text-[#424754]" />
      <Featured />
      <DebugLog />
      <Blog />
      <hr className="h-px text-[#424754]" />
      <Contact />
    </section>
  );
}
