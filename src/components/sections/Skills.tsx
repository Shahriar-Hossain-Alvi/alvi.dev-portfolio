import Header from "@/src/components/ui/Header";
import SkillCard from "@/src/components/ui/Skills/SkillCard";
import {
  backendSkillList,
  currentlyLearningSkillList,
  frontendSkillList,
  toolSkillList,
} from "@/src/data/skills";
import SkillItem from "@/src/types/skills";

const Skills = () => {
  return (
    <section id="skills" className="py-10">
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
    </section>
  );
};

export default Skills;
