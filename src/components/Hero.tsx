
import React from "react";

const Hero = () => (
  <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 gap-8 md:gap-16 mb-16" style={{minHeight:'40vh'}}>
    <div className="flex-1 text-left">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-win11accent2 tracking-tight">
        Hi, I&apos;m <span className="text-win11accent">Your Name</span>
      </h1>
      <p className="text-xl md:text-2xl mb-6 text-gray-700">
        MERN Full Stack Developer<br />Building seamless, scalable web apps.
      </p>
      <div className="flex gap-4 mt-4">
        <a
          href="#projects"
          className="bg-win11accent text-white px-6 py-2 rounded-lg font-medium hover:bg-win11accent2 transition-colors shadow-win11 hover:scale-105"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-2 rounded-lg border border-win11accent2 text-win11accent2 hover:bg-win11accent2 hover:text-white font-medium transition-colors hover:scale-105"
        >
          Contact Me
        </a>
      </div>
    </div>
    <div className="flex-1 flex items-center justify-center">
      <div className="w-44 h-44 md:w-60 md:h-60 rounded-full overflow-hidden shadow-win11xl ring-4 ring-win11accent ring-opacity-20 bg-gradient-to-tr from-win11accent to-win11accent2 flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=facearea&w=400&q=80"
          alt="Profile"
          className="object-cover w-full h-full"
        />
      </div>
    </div>
  </section>
);

export default Hero;
