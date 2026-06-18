import { personalData } from "@/data/personalData";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-textMain section-title mx-auto">Tentang Saya</h2>
          <p className="text-gray-600 text-lg leading-relaxed mt-10">{personalData.about}</p>
          <div className="mt-8 flex justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2">📍 {personalData.domicile}</span>
            <span className="flex items-center gap-2">⚡ Open to Work</span>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;