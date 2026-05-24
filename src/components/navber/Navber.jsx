import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navber() {

const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll function
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  return (
    <nav
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
    isScrolled
      ? "bg-[#050816]/80 backdrop-blur-xl border-b border-[#8245ec]/20 shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
      : "bg-transparent"
  }`}
>
  <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

    <div className="flex items-center justify-between py-5">

      {/* LOGO */}
      <div className="group cursor-pointer">

        <h1 className="text-2xl md:text-3xl font-black tracking-wider flex items-center">

          {/* Left Bracket */}
          <span className="text-[#8245ec] group-hover:-translate-x-1 transition duration-300">
            &lt;
          </span>

          {/* Main Name */}
          <span className="mx-1 bg-gradient-to-r from-[#8245ec] via-white to-[#c084fc] bg-clip-text text-transparent drop-shadow-lg">
            Tridib.dev
          </span>

          {/* Right Bracket */}
          <span className="text-[#8245ec] group-hover:translate-x-1 transition duration-300">
            /&gt;
          </span>

        </h1>

      </div>

      {/* DESKTOP MENU */}
      <ul className="hidden md:flex items-center gap-10 text-[15px] font-semibold text-gray-300">

        {menuItems.map((item) => (
          <li key={item.id} className="relative group">

            <button
              onClick={() => handleMenuItemClick(item.id)}
              className={`transition duration-300 hover:text-white ${
                activeSection === item.id
                  ? "text-[#8245ec]"
                  : ""
              }`}
            >
              {item.label}
            </button>

            {/* Animated Underline */}
            <span
              className={`absolute left-0 -bottom-2 h-[2px] rounded-full bg-gradient-to-r from-[#8245ec] to-pink-500 transition-all duration-300 ${
                activeSection === item.id
                  ? "w-full"
                  : "w-0 group-hover:w-full"
              }`}
            ></span>

          </li>
        ))}

      </ul>

      {/* SOCIAL ICONS */}
      <div className="hidden md:flex items-center gap-4">

        {/* GitHub */}
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 w-11 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 hover:scale-110 transition duration-300"
        >
          <FaGithub size={20} />
        </a>

        {/* LinkedIn */}
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 w-11 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 hover:scale-110 transition duration-300"
        >
          <FaLinkedin size={20} />
        </a>

      </div>

      {/* MOBILE MENU ICON */}
      <div className="md:hidden">
        {isOpen ? (
          <FiX
            onClick={() => setIsOpen(false)}
            className="text-3xl text-white cursor-pointer hover:text-[#8245ec] transition duration-300"
          />
        ) : (
          <FiMenu
            onClick={() => setIsOpen(true)}
            className="text-3xl text-white cursor-pointer hover:text-[#8245ec] transition duration-300"
          />
        )}
      </div>

    </div>
  </div>

  {/* MOBILE MENU */}
  {isOpen && (
    <div className="md:hidden absolute top-[90px] left-1/2 -translate-x-1/2 w-[92%] rounded-3xl border border-white/10 bg-[#0b1020]/95 backdrop-blur-2xl shadow-2xl overflow-hidden">

      <ul className="flex flex-col items-center gap-7 py-10 text-gray-300 font-semibold">

        {menuItems.map((item) => (
          <li key={item.id}>

            <button
              onClick={() => {
                handleMenuItemClick(item.id);
                setIsOpen(false);
              }}
              className={`text-lg transition duration-300 hover:text-[#8245ec] ${
                activeSection === item.id
                  ? "text-[#8245ec]"
                  : ""
              }`}
            >
              {item.label}
            </button>

          </li>
        ))}

        {/* MOBILE SOCIAL ICONS */}
        <div className="flex items-center gap-5 pt-5">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 w-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 transition duration-300"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 w-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 transition duration-300"
          >
            <FaLinkedin size={22} />
          </a>

        </div>

      </ul>
    </div>
  )}
</nav>
    
  )
}
