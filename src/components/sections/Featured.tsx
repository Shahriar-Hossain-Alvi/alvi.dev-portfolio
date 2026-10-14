import FeaturedCards from "@/src/components/ui/Featured/FeaturedCards";
import Header from "@/src/components/ui/Header";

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
    <section className="py-10">
      <Header title="Featured Projects" />
      <FeaturedCards projects={projects} />
    </section>
  );
};

export default Featured;
