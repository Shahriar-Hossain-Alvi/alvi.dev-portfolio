import Header from "@/src/components/ui/Header";
import ProjectCards from "@/src/components/ui/ProjectCards";
import { ArrowRight } from "@deemlol/next-icons";
import Link from "next/link";

async function getProjects() {
  const res = await fetch(
    "https://md-shahriar-hossain-alvi-server.vercel.app/projects",
    {
      next: { revalidate: 3600 },
    },
  );
  return res.json();
}

const Featured = async () => {
  const projects = await getProjects();

  return (
    <section id="featured" className="py-10">
      <Header title="Featured Projects" />
      <ProjectCards projects={projects} />

      <div className="mx-auto text-center mt-10">
        <Link
          href="/projects"
          className="bg-button rounded-lg px-10 py-3 text-white hover:bg-blue-800 transition-colors duration-300 ease-in-out"
        >
          <span>All Projects</span>

          <ArrowRight size={17} strokeWidth={2.5} className="inline" />
        </Link>
      </div>
    </section>
  );
};

export default Featured;
