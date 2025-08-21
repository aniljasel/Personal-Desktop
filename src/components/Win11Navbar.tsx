
import React from "react";

const sections = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const Win11Navbar = () => {
  return (
    <nav className="flex items-center justify-center py-6 px-8 mb-10">
      <div className="win11-glass flex gap-6 px-8 py-3 rounded-full shadow-win11xl items-center z-20 backdrop-blur-win11 border " style={{maxWidth:'900px'}}>
        <span className="font-bold text-lg text-win11accent2 mr-8 tracking-tight" style={{letterSpacing:'-0.02em'}}>
          <span className="text-win11accent">MERN</span> Dev Portfolio
        </span>
        {sections.map(section => (
          <button
            key={section.id}
            className="relative px-4 py-1 text-gray-600 hover:text-win11accent2 font-medium rounded transition-colors"
            onClick={() => scrollToSection(section.id)}
          >
            {section.name}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Win11Navbar;
