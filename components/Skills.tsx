import { personalData } from "@/data/personalData";

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-textMain section-title">Keahlian Teknis</h2>
        <div className="flex flex-wrap gap-3">
          {personalData.skills.map((skill, index) => (
            <span key={index} className="px-4 py-2 bg-white border border-purple-100 text-textMain rounded-full text-sm font-medium shadow-sm hover:border-primary hover:text-primary transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;