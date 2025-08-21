
import React from "react";
import Win11Window from "./Win11Window";
import { Github } from "lucide-react";

type Project = {
  title: string;
  image: string;
  description: string;
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Task Management App",
    image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=600&q=80",
    description:
      "A modern MERN stack task manager with real-time updates and drag-and-drop UI.",
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "E-Commerce Platform",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80",
    description:
      "A scalable full-stack shopping site featuring authentication, payments, and admin panel.",
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Chat Application",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
    description:
      "Real-time group and private chat with socket.io, React, and MongoDB.",
    github: "https://github.com/",
    demo: "#",
  },
];

const Projects = () => (
  <section id="projects" className="mb-0 scroll-mt-24 h-full w-full">
    <Win11Window>
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-win11accent">
        Featured Projects
      </h2>
      <div className="flex-1 h-full w-full overflow-auto">
        <div
          className={`
            w-full h-full
            transition-all duration-200
            max-w-[700px]:grid max-w-[700px]:grid-cols-1 max-w-[700px]:gap-6
            min-w-[701px]:flex min-w-[701px]:flex-row min-w-[701px]:gap-8
          `}
          style={{
            minHeight: 0,
            flex: 1,
          }}
        >
          {projects.map(project => (
            <div
              key={project.title}
              className={`
                bg-white/90 shadow rounded-t-[16px]
                flex flex-col items-stretch
                min-h-[260px] w-full
                overflow-hidden
                transition duration-200
                // Removed hover:scale and hover:shadow
                min-w-[701px]:w-[370px] min-w-[701px]:flex-1
              `}
              style={{
                height: "100%",
                maxWidth: "400px",
                margin: "0 auto",
              }}
            >
              <div className="relative w-full aspect-[16/9]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full min-h-[120px] rounded-t-[16px]"
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "120px",
                  }}
                />
              </div>
              <div className="flex flex-col flex-1 p-4">
                <div className="font-bold text-base mb-1 text-win11accent2 break-words">
                  {project.title}
                </div>
                <div className="text-gray-700 mb-2 flex-1 text-[15px]">
                  {project.description}
                </div>
                <div className="flex gap-3 mt-2">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.github}
                    className="flex items-center gap-2 text-win11accent hover:underline text-[15px]"
                  >
                    <Github size={18} /> GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      className="text-win11accent2 underline hover:no-underline font-medium text-[15px]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Win11Window>
  </section>
);

export default Projects;
