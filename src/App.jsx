import React from "react";

import Navber from "./components/navber/Navber";
import Experience from "./components/experience/Experience";
import Education from "./components/education/Education";
import Contact from "./components/contact/Contact";
import Skills from "./components/skills/Skills";
import Footer from "./components/footer/Footer";
import Work from "./components/work/Work";
import About from "./components/about/About";
import BlurBlob from "./BlurBlob";

import "./App.css";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* ================= BACKGROUND EFFECTS ================= */}

      {/* TOP LEFT GLOW */}
      <BlurBlob
        position={{ top: "5%", left: "-10%" }}
        size={{ width: "35%", height: "40%" }}
      />

      {/* BOTTOM RIGHT GLOW */}
      <BlurBlob
        position={{ bottom: "0%", right: "-10%" }}
        size={{ width: "30%", height: "35%" }}
      />

      {/* CENTER SMALL GLOW */}
      <BlurBlob
        position={{ top: "45%", left: "40%" }}
        size={{ width: "18%", height: "20%" }}
      />

      {/* PREMIUM GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#8b5cf633_0%,transparent_30%),radial-gradient(circle_at_bottom_right,#06b6d433_0%,transparent_30%)]"></div>

      {/* MODERN GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b55_1px,transparent_1px),linear-gradient(to_bottom,#1e293b55_1px,transparent_1px)] bg-[size:35px_35px]"></div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[#050816]/80"></div>

      {/* NOISE TEXTURE */}
      <div className="absolute inset-0 opacity-20 noise"></div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="relative z-10">

        {/* NAVBAR */}
        <Navber />

        {/* HERO SECTION */}
        <About />

        {/* SKILLS */}
        <div className="relative py-20">
          <div className="absolute left-1/2 top-0 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"></div>

          <Skills />
        </div>

        {/* EXPERIENCE */}
        <div className="relative py-20">
          <div className="absolute left-1/2 top-0 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>

          <Experience />
        </div>

        {/* PROJECTS */}
        <div className="relative py-20">
          <div className="absolute left-1/2 top-0 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"></div>

          <Work />
        </div>

        {/* EDUCATION */}
        <div className="relative py-20">
          <div className="absolute left-1/2 top-0 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"></div>

          <Education />
        </div>

        {/* CONTACT */}
        <div className="relative py-20">
          <div className="absolute left-1/2 top-0 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"></div>

          <Contact />
        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </div>
  );
}

export default App;