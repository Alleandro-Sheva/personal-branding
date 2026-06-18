import { personalData } from "@/data/personalData";

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-textMain section-title">Layanan</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {personalData.services.map((service, index) => (
            <div key={index} className="p-8 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="mb-4 bg-purple-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl">✨</div>
              <h3 className="text-xl font-bold mb-3 text-textMain">{service.title}</h3>
              <p className="text-gray-500">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;