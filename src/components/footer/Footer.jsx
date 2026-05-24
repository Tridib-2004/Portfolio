import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-10 px-[12vw] md:px-[7vw] lg:px-[20vw] border-t border-gray-800">
      <div className="container mx-auto text-center">

        {/* Name */}
        <h2 className="text-2xl font-bold text-purple-500">
          Tridib Bag
        </h2>

        {/* Role */}
        <p className="text-gray-400 mt-2 text-sm">
          MERN Stack Developer • Software Engineer
        </p>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-5 mt-6">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="text-sm text-gray-300 hover:text-purple-500 transition"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-6">
          <a
            href="https://github.com/Tridib-2004"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl hover:text-purple-500 transition-transform hover:scale-110"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/tridib-bag/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl hover:text-blue-500 transition-transform hover:scale-110"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Quote */}
        <p className="text-gray-500 mt-6 text-sm italic">
          “Building scalable solutions with MERN stack & modern web technologies.”
        </p>

        {/* Copyright */}
        <p className="text-xs text-gray-600 mt-6">
          © {new Date().getFullYear()} Tridib Bag. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;