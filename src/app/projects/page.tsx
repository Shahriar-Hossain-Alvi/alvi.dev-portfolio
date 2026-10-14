// app/projects/page.tsx (Server Component, no 'use client')
async function getProjects() {
  const res = await fetch(
    "https://md-shahriar-hossain-alvi-server.vercel.app/projects",
    {
      next: { revalidate: 3600 },
    },
  );
  return res.json();
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  console.log(projects);
  // return <ProjectGrid projects={projects} />;

  return <div>Projects</div>;
}
