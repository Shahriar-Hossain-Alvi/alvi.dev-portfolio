import Gallery from "@/src/components/ui/Gallery";
import { getScreenshots } from "@/src/lib_screenshots";
import Link from "next/link";
import { notFound } from "next/navigation";
import Project from "@/src/types/projectData";
import { projectNotes } from "@/src/data/content";

const List = ({ title, items }: { title: string; items?: string[] }) =>
  items?.length ? (
    <>
      <h2 className="mt-8 font-hanken text-2xl font-bold">{title}</h2>
      <ul className="mt-2 list-disc pl-5 text-paragraph">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </>
  ) : null;

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(
    "https://md-shahriar-hossain-alvi-server.vercel.app/allProjects",
    {
      next: { revalidate: 3600 },
    },
  );
  const projects: Project[] = await res.json();
  // console.log(projects);
  const project = projects.find((p) => p._id === id);
  if (!project) notFound();
  const notes = projectNotes[project.projectName];
  const shots = getScreenshots(project.projectName);
  console.log(project.projectName);
  const repo = project.codeLink?.client_side_code;

  return (
    <article className="mx-auto max-w-3xl py-10">
      <Link href="/#featured" className="text-light-blue">
        Back to projects
      </Link>
      <h1 className="my-4 font-hanken text-4xl font-bold">
        {project.projectName}
      </h1>
      <Gallery
        images={shots.length ? shots : [project.home_page_image]}
        name={project.projectName}
      />
      <p className="mt-6 text-paragraph">
        {project.projectDetails.description}
      </p>
      <List
        title="Main technology stack"
        items={project.projectDetails.technologiesUsed}
      />
      <List title="Challenges faced" items={notes?.challenges} />
      <List title="Improvements and future plans" items={notes?.future} />
      <div className="mt-8 flex flex-wrap gap-3">
        {project.liveLink?.map((l, i) => (
          <a
            key={l}
            href={l}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-button px-5 py-2"
          >
            Live {i + 1}
          </a>
        ))}
        {repo && (
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/15 px-5 py-2"
          >
            GitHub (client)
          </a>
        )}
      </div>
    </article>
  );
}
