export interface PersonalData {
  name: string;
  profession: string;
  domicile: string;
  goal: string;
  about: string;
  skills: string[];
  services: Service[];
  portfolio: Project[];
  experience: Experience[];
  education: Education[];
  contact: ContactInfo;
}

export interface Service { title: string; desc: string; }
export interface Project { title: string; category: string; image: string; }
export interface Experience { role: string; company: string; period: string; desc: string; }
export interface Education { school: string; degree: string; period: string; desc: string; }
export interface ContactInfo { email: string; phone: string; linkedin: string; github: string; instagram: string; }