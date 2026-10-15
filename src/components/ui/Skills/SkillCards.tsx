// import SkillItem from "@/src/types/skills";

// const SkillCards = ({
//   skillSetName,
//   skillData,
// }: {
//   skillSetName: string;
//   skillData: SkillItem[];
// }) => {
//   return (
//     <div>
//       <h1 className="text-3xl text-center my-4">{skillSetName}</h1>

//       <div className="flex gap-2 flex-wrap justify-center">
//         {skillData.map((item) => (
//           <div
//             key={item.name}
//             className="bg-skill-card w-44 sm:w-56 p-2 rounded-sm flex items-center justify-start pr-5 hover:scale-110 transition-all duration-75 ease-in-out hover:border hover:border-light-blue/50"
//           >
//             <div className="w-16">
//               <img src={item.icon} alt="Skill Icon" />
//             </div>
//             <h4 className="font-jetbrains font-medium text-lg ml-2">
//               {item.name}
//             </h4>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SkillCards;

// src/components/ui/skills/SkillCard.tsx
import SkillItem from "@/src/types/skills";

const SkillCard = ({
  skillSetName,
  skillData,
}: {
  skillSetName: string;
  skillData: SkillItem[];
}) => {
  return (
    <div className="h-full rounded-2xl border border-white/10 bg-footer-bg p-5">
      <h3 className="mb-4 font-hanken text-xl font-semibold text-heading">
        {skillSetName}
      </h3>

      <ul className="flex flex-wrap gap-2">
        {skillData.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-2 pr-3.5 transition duration-200 hover:scale-110 hover:border-light-blue/40 hover:bg-white/10"
          >
            <img
              src={item.icon}
              alt=""
              className={`h-6 w-6 object-contain ${item.invertOnDark ? "invert" : ""}`}
            />
            <span className="font-jetbrains text-sm text-heading">
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCard;
