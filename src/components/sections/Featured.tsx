import Header from "@/src/components/ui/Header";
import ProjectCards from "@/src/components/ui/ProjectCards";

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
    </section>
  );
};

export default Featured;
