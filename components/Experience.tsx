import { personalData } from "@/data/personalData";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold mb-10 text-textMain section-title">
            Pengalaman
          </h2>
          <div className="space-y-8 border-l-2 border-purple-100 ml-3 pl-8 relative">
            {personalData.experience.map((exp, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[41px] top-1 w-5 h-5 bg-primary rounded-full border-4 border-white shadow"></span>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <span className="text-xs font-semibold text-primary bg-purple-50 px-2 py-1 rounded">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-bold mt-2 text-textMain">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    {exp.company}
                  </p>
                  <p className="text-gray-500 text-sm">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-10 text-textMain section-title">
            Pendidikan
          </h2>
          <div className="space-y-8 border-l-2 border-orange-100 ml-3 pl-8 relative">
            {personalData.education.map((edu, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[41px] top-1 w-5 h-5 bg-accent rounded-full border-4 border-white shadow"></span>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <span className="text-xs font-semibold text-accent bg-orange-50 px-2 py-1 rounded">
                    {edu.period}
                  </span>
                  <h3 className="text-lg font-bold mt-2 text-textMain">
                    {edu.school}
                  </h3>
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    {edu.degree}
                  </p>
                  <p className="text-gray-500 text-sm">{edu.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Experience;
