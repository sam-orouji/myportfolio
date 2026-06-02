"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Project = {
  name: string;
  category: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
};

const projects: Project[] = [
  {
    name: "IRIS",
    category: "AR / XR",
    description:
      "Open-source AR command & control system for Meta Quest. Syncs spatially anchored tactical markers across headsets in under 75ms using WebSockets and SLAM-based positioning in GPS-denied environments.",
    tech: ["Unity", "C#", "React", "sqllite", "websockets"],
    github: "https://github.com/itsdylon/IRIS",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7463212095237521408/",

  },
  {
    name: "Crowdplay",
    category: "web development",
    description:
      "Real-time collaborative music app allowing local and remote users to vote to manage a shared Spotify queue with synchronized playback, deployed to 1,300+ users.",
    tech: ["React.js", "Node.js", "MongoDB", "Spotify API"],
    github: "https://github.com/sam-orouji/Crwdplay",
  },
  {
    name: "mBED cave explorer",
    category: "Embedded Systems",
    description:
      "Embedded 2D game on ARM mbed via mapping a 40×25 tile world to a hashmap with a fixed 100ms game loop driving input, state, and rendering on a 128×128 uLCD. Validated end-to-end on hardware with stackable attack logic and persistent leaderboard state.",
    tech: ["C++", "Linux", "Embedded Design"],
    link: "https://www.youtube.com/watch?v=hIBHEMLUQmI",
    github: "https://github.com/sam-orouji/mBED-cave-explorer"
  },
  {
    name: "Gauge",
    category: "iOS",
    description:
      "Developed Gauge, a social media app for sharing hot takes where they are shared, rated, and matched through interactive games with dynamic feeds and personalized discovery. Won Best Design and Best overall app at Spring 2025 demo day.",
    tech: ["Swift", "Swift UI", "OpenAI API", "Firebase/Firestore", "pinecone"],
    github: "https://github.com/gtiosclub/Gauge"
  },
];

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full group border-t border-[#222] py-8 flex items-center justify-between text-left cursor-pointer transition-colors hover:border-white/20"
        aria-expanded={open}
      >
        <div className="flex items-baseline gap-6">
          <span className="text-base md:text-lg font-semibold uppercase tracking-wide text-white group-hover:opacity-80 transition-opacity">
            {project.name}
          </span>
          <span className="text-xs tracking-[0.15em] uppercase text-white/30">
            {project.category}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-xs tracking-[0.15em] uppercase text-white/30">
          </span>
          {/* Chevron */}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="text-white/40 text-xl leading-none select-none"
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <div className="pb-8 pt-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              <p className="text-sm leading-relaxed text-white/60">
                {project.description}
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] tracking-[0.15em] uppercase border border-[#333] px-3 py-1 text-white/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-[0.15em] uppercase text-white/40 hover:text-white transition-colors"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-[0.15em] uppercase text-white/40 hover:text-white transition-colors"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="px-8 pt-20 pb-12 md:px-16 border-t border-[#222]">
      <motion.p
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="text-xs tracking-[0.2em] uppercase text-white/40 mb-16"
      >
        Projects
      </motion.p>

      <div>
        {projects.map((project, i) => (
          <ProjectRow key={project.name} project={project} index={i} />
        ))}
        <div className="border-t border-[#222]" />
      </div>
    </section>
  );
}