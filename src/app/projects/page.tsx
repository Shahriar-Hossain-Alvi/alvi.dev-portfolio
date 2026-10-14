import Header from "@/src/components/ui/Header";
import ProjectCards from "@/src/components/ui/ProjectCards";

// app/projects/page.tsx (Server Component, no 'use client')
async function getAllProjects() {
  const res = await fetch(
    "https://md-shahriar-hossain-alvi-server.vercel.app/allProjects",
    {
      next: { revalidate: 3600 },
    },
  );
  return res.json();
}

export default async function ProjectsPage() {
  const allProjects = await getAllProjects();

  return (
    <section id="featured" className="py-10">
      <Header title="All Projects" />
      <ProjectCards projects={allProjects} />
    </section>
  );
}
