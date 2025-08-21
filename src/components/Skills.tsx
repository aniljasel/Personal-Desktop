
import React from "react";
import {
  Database,
  Server,
  Atom,
  GitBranch,
  Dock,
  Cloud,
  Figma,
  Terminal,
} from "lucide-react";
import Win11Window from "./Win11Window";

const skills = [
  { label: "MongoDB", icon: <Database className="text-green-600" size={48} /> },
  { label: "Express.js", icon: <Server className="text-gray-800" size={48} /> },
  { label: "React", icon: <Atom className="text-blue-500" size={48} /> },
  { label: "Node.js", icon: <Terminal className="text-green-700" size={48} /> },
  { label: "Git", icon: <GitBranch className="text-orange-600" size={48} /> },
  { label: "Docker", icon: <Dock className="text-sky-500" size={48} /> },
  { label: "Cloud", icon: <Cloud className="text-blue-400" size={48} /> },
  { label: "Figma", icon: <Figma className="text-pink-600" size={48} /> },
];

const Skills = () => (
  <section id="skills" className="mb-12 scroll-mt-24">
    <Win11Window>
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-win11accent2">
        Skills
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
        {skills.map((skill) => (
          <div
            key={skill.label}
            className="
              win11-tile 
              bg-white/95
              flex flex-col items-center justify-center
              shadow-lg
              p-6 md:p-8
              min-h-[120px] md:min-h-[140px]
              w-full
              aspect-square
              rounded-t-[16px]
              hover:shadow-xl
              hover:scale-105
              transition-all
              duration-300
              border border-gray-200/50
            "
          >
            <div className="mb-3 flex items-center justify-center">
              {skill.icon}
            </div>
            <span className="text-sm md:text-base font-semibold text-gray-800 text-center leading-tight">
              {skill.label}
            </span>
          </div>
        ))}
      </div>
    </Win11Window>
  </section>
);

export default Skills;
