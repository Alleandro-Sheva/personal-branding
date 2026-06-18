import { personalData } from "@/data/personalData";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 border-t border-gray-800">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.</p>
        <p className="text-sm text-gray-600 mt-2">Built with Next.js, TypeScript, and Tailwind v4.</p>
      </div>
    </footer>
  );
};
export default Footer;