import ExpandableText from "@/src/components/ui/Featured/ExpandableText";
import Project from "@/src/types/projectData";
import Image from "next/image";
import Link from "next/link";

const ghostBtn =
  "rounded-lg border border-white/15 px-3 py-1.5 text-sm text-heading transition hover:border-light-blue/50 hover:text-light-blue";

const ProjectCards = ({ projects }: { projects: Project[] }) => {
  return (
    // <div className="grid gap-2 sm:gap-3 md:gap-5 sm:grid-cols-2 md:grid-cols-3">
    //   {projects.map((projects, index) => (
    //     <div key={projects._id} className="group bg-footer-bg p-5">
    //       <div>
    //         <Image
    //           src={projects.home_page_image}
    //           sizes="(max-width: 768px) 100vw, 33vw"
    //           width={700}
    //           height={500}
    //           className="w-full h-72 hover:object-bottom transition-all duration-500 ease-in object-cover"
    //           alt="Project Homepage"
    //           // priority
    //         />
    //       </div>

    //       <div className="my-3">
    //         <h2 className="mb-3 font-hanken font-bold text-2xl">
    //           {projects.projectName}
    //         </h2>

    //         <ExpandableText text={projects?.projectDetails?.description} />

    //         <div className="mt-6 mb-4">
    //           <h2 className="font-hanken text-xl font-semibold underline underline-offset-2 mb-2">
    //             Technologies
    //           </h2>
    //           <ul className="flex gap-3 flex-wrap font-jetbrains text-light-blue">
    //             {projects?.projectDetails?.technologiesUsed.map((item) => (
    //               <li key={item}>{item}</li>
    //             ))}
    //           </ul>
    //         </div>

    //         <hr className="h-px text-[#424754]" />

    //         <div className="mt-6 text-btn-text text-sm md:text-base space-y-4 font-hanken text-center  font-semibold">
    //           <div className="grid grid-cols-2 gap-3">
    //             <Link
    //               href={projects?.codeLink?.client_side_code}
    //               className="hover:bg-skill-card border border-btn-text py-2 rounded-md"
    //               target="_blank"
    //             >
    //               Frontend Code
    //             </Link>

    //             <Link
    //               href={projects?.codeLink?.server_side_code}
    //               className="hover:bg-skill-card border border-btn-text py-2 rounded-md"
    //               target="_blank"
    //             >
    //               Backend code
    //             </Link>
    //           </div>

    //           <div className="grid grid-cols-2 gap-3">
    //             {projects.liveLink.map((link, index) => (
    //               <Link
    //                 href={link}
    //                 key={index}
    //                 className="hover:bg-skill-card border border-btn-text py-2 rounded-md"
    //                 target="_blank"
    //               >
    //                 Live Link
    //               </Link>
    //             ))}
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   ))}
    // </div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-5">
      {projects.map((project) => (
        <article
          key={project._id}
          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-footer-bg transition duration-300 hover:-translate-y-1 hover:border-light-blue/40 hover:shadow-[0_8px_30px_rgba(173,198,255,0.08)]"
        >
          <Image
            src={project?.home_page_image}
            sizes="(max-width: 768px) 100vw, 33vw"
            width={700}
            height={500}
            loading="lazy"
            alt={`${project.projectName} homepage screenshot`}
            className="h-56 w-full object-cover object-top transition-all duration-1000 ease-in-out group-hover:object-bottom"
          />

          <div className="flex flex-1 flex-col p-5">
            <h3 className="mb-2 font-hanken text-2xl font-bold text-heading">
              {project.projectName}
            </h3>

            <ExpandableText text={project.projectDetails.description} />

            <ul className="my-4 flex flex-wrap gap-1.5">
              {project?.projectDetails?.technologiesUsed.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-light-blue/10 px-2.5 py-1 font-jetbrains text-xs text-light-blue"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-5">
              <Link href={`/projects/${project._id}`} className={ghostBtn}>
                View Details
              </Link>
              {project.liveLink?.map((link, index) => (
                <Link
                  href={link}
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-button px-4 py-1.5 text-sm font-medium text-btn-text transition hover:brightness-110"
                >
                  Live {index + 1}
                </Link>
              ))}

              {project.codeLink?.client_side_code && (
                <a
                  href={project.codeLink.client_side_code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ghostBtn}
                >
                  Frontend
                </a>
              )}
              {project?.codeLink?.server_side_code && (
                <a
                  href={project.codeLink.server_side_code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ghostBtn}
                >
                  Backend
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ProjectCards;
