export default async function page() {
  // app/projects/page.tsx (Server Component, no 'use client')
  // async function getProjects() {
  //   const res = await fetch('https://your-api.com/projects', { next: { revalidate: 3600 } })
  //   return res.json()
  // }
  // export default async function ProjectsPage() {
  //   const projects = await getProjects()
  //   return <ProjectGrid projects={projects} />
  // }

  //   async function getProjects() {
  //   const res = await fetch('https://your-express-api.com/api/projects', { next: { revalidate: 3600 } })
  //   return res.json()
  // }

  return (
    <div>
      <h1>All Projects</h1>
      projects in card
    </div>
  );
}
