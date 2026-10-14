import ExpandableText from "@/src/components/ui/Featured/ExpandableText";
import Project from "@/src/types/projectData";
import Image from "next/image";
import Link from "next/link";

const FeaturedCards = ({ projects }: { projects: Project[] }) => {
  return (
    <div className="grid gap-2 sm:gap-3 md:gap-5 sm:grid-cols-2 md:grid-cols-3">
      {projects.map((projects, index) => (
        <div key={projects._id} className="group bg-footer-bg p-5">
          <div>
            <Image
              src={projects.home_page_image}
              sizes="(max-width: 768px) 100vw, 33vw"
              width={700}
              height={500}
              className="w-full h-72 hover:object-bottom transition-all duration-500 ease-in object-cover"
              alt="Project Homepage"
              // priority
            />
          </div>

          <div className="my-3">
            <h2 className="mb-3 font-hanken font-bold text-2xl">
              {projects.projectName}
            </h2>

            <ExpandableText text={projects?.projectDetails?.description} />

            <div className="mt-6 mb-4">
              <h2 className="font-hanken text-xl font-semibold underline underline-offset-2 mb-2">
                Technologies
              </h2>
              <ul className="flex gap-3 flex-wrap font-jetbrains text-light-blue">
                {projects?.projectDetails?.technologiesUsed.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <hr className="h-px text-[#424754]" />

            <div className="mt-6 text-btn-text text-sm md:text-base space-y-4 font-hanken text-center  font-semibold">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={projects?.codeLink?.client_side_code}
                  className="hover:bg-skill-card border border-btn-text py-2 rounded-md"
                  target="_blank"
                >
                  Frontend Code
                </Link>

                <Link
                  href={projects?.codeLink?.server_side_code}
                  className="hover:bg-skill-card border border-btn-text py-2 rounded-md"
                  target="_blank"
                >
                  Backend code
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {projects.liveLink.map((link, index) => (
                  <Link
                    href={link}
                    key={index}
                    className="hover:bg-skill-card border border-btn-text py-2 rounded-md"
                    target="_blank"
                  >
                    Live Link
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedCards;
