import Header from "@/src/components/ui/Header";
import SkillCards from "@/src/components/ui/Skills/SkillCards";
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
        <SkillCards skillSetName="Frontend" skillData={frontendSkillList} />

        {/* Backend */}
        <SkillCards skillSetName="Backend" skillData={backendSkillList} />

        {/* Tools */}
        <SkillCards skillSetName="Tools" skillData={toolSkillList} />
      </div>

      {/* currently learning */}
      <div>
        <SkillCards
          skillSetName="Currently Learning"
          skillData={currentlyLearningSkillList}
        />
      </div>
    </section>
  );
};

export default Skills;
