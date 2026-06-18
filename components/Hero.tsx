import { personalData } from "@/data/personalData";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 bg-background"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 fade-in-up">
          <span className="inline-block px-3 py-1 bg-purple-100 text-primary text-xs font-bold tracking-wider rounded-full mb-2">
            SELAMAT DATANG
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-textMain">
            Halo, Saya <br />
            <span className="text-primary">{personalData.name}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium">
            {personalData.profession}
          </p>
          <p className="text-gray-500 max-w-lg">{personalData.goal}</p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-3.5 bg-primary text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Hubungi Saya
            </a>
            <a
              href="#portfolio"
              className="px-8 py-3.5 bg-white border-2 border-primary text-primary font-semibold rounded-lg hover:bg-purple-50 transition-all"
            >
              Lihat Karya
            </a>
          </div>
        </div>
        <div
          className="flex justify-center fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-primary rounded-full opacity-20 blur-3xl transform translate-x-4 translate-y-4"></div>
            <img
              src={`https://picsum.photos/seed/${personalData.name.replace(/\s/g, "")}/400/400`}
              alt="Profile"
              className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
