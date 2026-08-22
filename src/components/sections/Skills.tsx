import Header from "@/src/components/ui/Header";
import SkillCard from "@/src/components/ui/Skills/SkillCard";
import SkillItem from "@/src/types/skills";

const frontendSkillList: SkillItem[] = [
  {
    name: "HTML",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" />
    ),
  },
  {
    name: "CSS",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" />
    ),
  },
  {
    name: "TailwindCSS",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" />
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" />
    ),
  },
  {
    name: "React",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" />
    ),
  },
];

const backendSkillList: SkillItem[] = [
  {
    name: "Express.js",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" />
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" />
    ),
  },
  {
    name: "PostgeSAL",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" />
    ),
  },
  {
    name: "Python",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" />
    ),
  },
  {
    name: "FastAPI",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" />
    ),
  },
  {
    name: "SQLAlchemy",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlalchemy/sqlalchemy-original.svg" />
    ),
  },
];

const toolSkillList: SkillItem[] = [
  {
    name: "Git",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" />
    ),
  },
  {
    name: "GitHub",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" />
    ),
  },
  {
    name: "Docker",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" />
    ),
  },
  {
    name: "PgAdmin4",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-plain.svg" />
    ),
  },
  {
    name: "Postman",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" />
    ),
  },
  {
    name: "Figma",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" />
    ),
  },
];

const currentlyLearningSkillList: SkillItem[] = [
  {
    name: "Next.js",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" />
    ),
  },
  {
    name: "Typescript",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" />
    ),
  },
  {
    name: "Nest.js",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg" />
    ),
  },
  {
    name: "Prisma",
    icon: (
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" />
    ),
  },
];

const Skills = () => {
  return (
    <div className="py-10">
      <Header title="Skills" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Frontend */}
        <SkillCard skillSetName="Frontend" skillData={frontendSkillList} />

        {/* Backend */}
        <SkillCard skillSetName="Backend" skillData={backendSkillList} />

        {/* Tools */}
        <SkillCard skillSetName="Tools" skillData={toolSkillList} />
      </div>

      {/* currently learning */}
      <div>
        <SkillCard
          skillSetName="Currently Learning"
          skillData={currentlyLearningSkillList}
        />
      </div>
    </div>
  );
};

export default Skills;
