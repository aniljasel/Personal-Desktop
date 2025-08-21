
import React from "react";
import Win11Window from "./Win11Window";

const About = () => (
  <section id="about" className="mb-12 scroll-mt-24">
    <Win11Window>
      <h2 className="text-2xl md:text-3xl font-bold mb-2 text-win11accent">About Me</h2>
      <p className="text-lg text-gray-700 mt-4">
        I am a passionate <span className="font-semibold text-win11accent2">MERN stack developer</span> with experience delivering robust, scalable web applications.
        My expertise lies in building everything from landing pages to full-featured applications.
        <br />
        I love solving complex problems, collaborating with teams, and constantly upgrading my skills.
        Let&apos;s build something amazing together!
      </p>
    </Win11Window>
  </section>
);

export default About;
