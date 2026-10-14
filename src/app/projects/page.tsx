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
  const projects = await getAllProjects();
  console.log(projects);
  // return <ProjectGrid projects={projects} />;

  return <div>Projects</div>;
}
