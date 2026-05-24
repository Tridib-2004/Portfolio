import React from 'react'
import { SkillsInfo } from '../../constand';
import Tilt from "react-parallax-tilt";

export default function Skills() {
  return (
   <section
      id="skills"
      className="relative py-24 px-[7vw] md:px-[8vw] lg:px-[10vw] overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-600/20 rounded-full blur-[140px]"></div>

      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[150px]"></div>

      {/* SECTION HEADING */}
      <div className="text-center mb-16 relative z-10">
        <p className="text-violet-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
          MY SKILLS
        </p>

        <h2 className="text-4xl sm:text-5xl font-black text-white">
          Technologies I Use
        </h2>

        <div className="w-32 h-[4px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-5 rounded-full"></div>

        <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-base sm:text-lg leading-relaxed">
          A collection of technologies, frameworks, and tools I use to build
          modern, scalable, and high-performance web applications.
        </p>
      </div>

      {/* SKILLS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start relative z-10">
        {SkillsInfo.map((category, index) => (
          <Tilt
            key={index}
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            perspective={1200}
            scale={1.01}
            transitionSpeed={1200}
            gyroscope={true}
            className="h-full"
          >
            {/* CARD */}
            <div
              className="
                relative
                h-full
                rounded-[30px]
                border
                border-white/10
                bg-white/[0.03]
                backdrop-blur-xl
                p-6
                overflow-hidden
                transition-all
                duration-500
                hover:border-violet-500/40
                hover:shadow-[0_0_50px_rgba(139,92,246,0.15)]
              "
            >
              {/* CARD GLOW */}
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10"></div>

              {/* CATEGORY HEADER */}
              <div className="relative z-10 flex items-center gap-4 mb-8">
                <div className="w-2 h-10 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500"></div>

                <h3 className="text-3xl font-bold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* SKILL ITEMS */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-4 auto-rows-fr">
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="
                      group
                      relative
                      flex
                      flex-col
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-white/10
                      bg-[#0b1120]/70
                      p-5
                      min-h-[130px]
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:border-violet-500/50
                      hover:bg-violet-500/10
                      hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]
                    "
                  >
                    {/* ICON BOX */}
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 transition duration-300 group-hover:scale-110">
                      <img
                        src={skill.logo}
                        alt={skill.name}
                        className="w-10 h-10 object-contain"
                      />
                    </div>

                    {/* SKILL NAME */}
                    <span className="text-gray-200 text-sm sm:text-base font-medium text-center">
                      {skill.name}
                    </span>

                    {/* HOVER OVERLAY */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/0 to-fuchsia-500/0 group-hover:from-violet-500/10 group-hover:to-fuchsia-500/10 transition duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  )
}
