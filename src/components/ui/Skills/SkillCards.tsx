import SkillItem from "@/src/types/skills";

const SkillCards = ({
  skillSetName,
  skillData,
}: {
  skillSetName: string;
  skillData: SkillItem[];
}) => {
  return (
    <div>
      <h1 className="text-3xl text-center my-4">{skillSetName}</h1>

      <div className="flex gap-2 flex-wrap justify-center">
        {skillData.map((item) => (
          <div
            key={item.name}
            className="bg-skill-card w-44 sm:w-56 p-2 rounded-sm flex items-center justify-start pr-5 hover:scale-110 transition-all duration-75 ease-in-out hover:border hover:border-light-blue/50"
          >
            <div className="w-16">
              <img src={item.icon} alt="Skill Icon" />
            </div>
            <h4 className="font-jetbrains font-medium text-lg ml-2">
              {item.name}
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillCards;
