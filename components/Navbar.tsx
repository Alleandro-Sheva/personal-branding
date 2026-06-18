"use client";

import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 glass-nav border-b border-gray-100">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-primary tracking-tight">
          AS<span className="text-textMain">.dev</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
          <a href="#about" className="hover:text-primary transition-colors">
            Tentang
          </a>
          <a href="#skills" className="hover:text-primary transition-colors">
            Keahlian
          </a>
          <a href="#services" className="hover:text-primary transition-colors">
            Layanan
          </a>
          <a href="#portfolio" className="hover:text-primary transition-colors">
            Portofolio
          </a>
          <a
            href="#experience"
            className="hover:text-primary transition-colors"
          >
            Pengalaman
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 bg-primary text-white rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-primary/30"
          >
            Hubungi Saya
          </a>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden text-textMain"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="flex flex-col p-4 space-y-4 font-medium">
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="text-textMain hover:text-primary"
            >
              Tentang
            </a>
            <a
              href="#skills"
              onClick={() => setIsOpen(false)}
              className="text-textMain hover:text-primary"
            >
              Keahlian
            </a>
            <a
              href="#services"
              onClick={() => setIsOpen(false)}
              className="text-textMain hover:text-primary"
            >
              Layanan
            </a>
            <a
              href="#portfolio"
              onClick={() => setIsOpen(false)}
              className="text-textMain hover:text-primary"
            >
              Portofolio
            </a>
            <a
              href="#experience"
              onClick={() => setIsOpen(false)}
              className="text-textMain hover:text-primary"
            >
              Pengalaman
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-primary font-bold bg-purple-50 py-2 px-4 rounded-lg text-center"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
