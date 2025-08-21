
import React from "react";
import { Github, Linkedin, Globe } from "lucide-react";

const socials = [
  { href: "https://github.com/", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/", icon: Linkedin, label: "LinkedIn" },
  { href: "#", icon: Globe, label: "Portfolio" },
];

const Footer = () => (
  <footer className="w-full py-6 mt-8 flex flex-col items-center justify-center">
    <div className="flex gap-5 mb-2">
      {socials.map(social => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-win11accent2 transition-colors"
          aria-label={social.label}
        >
          <social.icon size={24} />
        </a>
      ))}
    </div>
    <div className="text-sm text-gray-400">
      © {new Date().getFullYear()} Your Name. All rights reserved.
    </div>
  </footer>
);

export default Footer;
