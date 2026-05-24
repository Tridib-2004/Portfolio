import React from 'react'
import { experiences } from '../../constand'
export default function Experience() {
  return (
     <section
  id="experience"
  className="relative py-28 px-[7vw] md:px-[8vw] lg:px-[12vw] overflow-hidden"
>
  {/* Background Glow */}
  <div className="absolute top-20 left-10 w-80 h-80 bg-violet-600/20 blur-[140px] rounded-full"></div>
  <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full"></div>

  {/* SECTION HEADER */}
  <div className="text-center mb-20 relative z-10">
    <p className="text-violet-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
      EXPERIENCE
    </p>

    <h2 className="text-4xl sm:text-5xl font-black text-white">
      My Journey
    </h2>

    <div className="w-32 h-[4px] bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-5 rounded-full"></div>

    <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-base sm:text-lg leading-relaxed">
      My learning journey through internships, projects, and real-world
      development experiences in full-stack web development.
    </p>
  </div>

  {/* TIMELINE */}
  <div className="relative max-w-6xl mx-auto">

    {/* CENTER LINE */}
    <div className="hidden md:block absolute left-1/2 top-0 w-[3px] h-full bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-500 -translate-x-1/2 rounded-full"></div>

    {/* EXPERIENCE CARDS */}
    {experiences.map((experience, index) => (
      <div
        key={experience.id}
        className={`relative flex items-center mb-20 ${
          index % 2 === 0
            ? "md:justify-start"
            : "md:justify-end"
        } justify-center`}
      >

        {/* TIMELINE DOT */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-20">
          <div className="w-16 h-16 rounded-full bg-[#0b1120] border-4 border-violet-500 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.6)]">
            <img
              src={experience.img}
              alt={experience.company}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
        </div>

        {/* CARD */}
        <div
          className={`
            relative
            w-full
            md:w-[46%]
            rounded-[28px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
            p-7
            overflow-hidden
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-violet-500/40
            hover:shadow-[0_0_50px_rgba(139,92,246,0.2)]
          `}
        >

          {/* CARD GLOW */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 opacity-0 hover:opacity-100 transition duration-500"></div>

          {/* TOP SECTION */}
          <div className="relative z-10 flex items-start gap-5">

            {/* LOGO */}
            <div className="w-16 h-16 min-w-[64px] rounded-2xl overflow-hidden bg-white/10 border border-white/10 p-2">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            {/* INFO */}
            <div className="flex flex-col">
              <h3 className="text-2xl font-bold text-white">
                {experience.role}
              </h3>

              <h4 className="text-violet-300 font-medium mt-1">
                {experience.company}
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                {experience.date}
              </p>
            </div>

          </div>

          {/* DESCRIPTION */}
          <p className="relative z-10 text-gray-400 leading-relaxed mt-6 text-[15px]">
            {experience.desc}
          </p>

          {/* SKILLS */}
          <div className="relative z-10 mt-6">

            <h5 className="text-white font-semibold mb-4">
              Technologies Used
            </h5>

            <div className="flex flex-wrap gap-3">
              {experience.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    font-medium
                    border
                    border-violet-500/30
                    bg-violet-500/10
                    text-violet-200
                    hover:bg-violet-500/20
                    transition
                    duration-300
                  "
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>

        </div>
      </div>
    ))}
  </div>
</section>
  )
}
