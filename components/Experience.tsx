"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const roles = [
  {
    period: "Summer 2026",
    title: "Research Intern",
    org: "University of Florida IoT4Ag Lab",
    detail: ["Building an NLP interface on UF's HiPerGator supercomputer using vLLM + Ollama to parse plain-language farmer queries into structured DSSAT crop simulation inputs",
    "Designed a LangGraph agent pipeline that classifies query intent (soil vs. cultivar), extracts phenological parameters, and auto-updates DSSAT input files", // — reducing manual configuration effort by ~40%
    "Engineered 20+ unit tests covering ambiguous crop stage descriptions, missing soil horizon data, conflicting location-phenology pairs, and malformed date inputs",] // — improving simulation input accuracy by ~30% over baseline
  },
  {
    period: "Spring 2026",
    title: "Undergraduate Researcher",
    org: "Georgia Institute of Technology advised by Diego Fratta",
    detail: [
      "Developed training data pipelines for Georgia Tech's ECE 2035 course AI tutoring system, cleaning and reformatting historical exam datasets to fine-tune a computer architecture domain-specific LLM.",
      "Created Python scripting to benchmark LLM performance across context retention, reasoning accuracy, and pedagogical alignment to identify the optimal model for guided, Socratic-style tutoring without direct answer leakage.",
    ],
  },
  {
    period: "Spring 2025 - Fall 2025",
    title: "Project Lead",
    org: "Georgia Tech iOS Club",
    detail: [
      "Led 15 junior developers alongside other technical leads and subteams, delivering results in sprint cycles",
      "Architected and developed YesChef, a cooking social media app featuring AI-assisted recipe creation, community feeds, and leaderboards, to the App Store",
      "Mentored junior developers in Swift, SwiftUI, Git, Firebase, and ChatGPT API integration",
    ],
  },
];

const education = [
  {
    period: "2024 — Present",
    title: "B.S. Computer Engineering",
    org: "Georgia Institute of Technology",
    detail: ["Concentration in Distributed Systems & Devices."],
  },
];

function TimelineItem({
  period,
  title,
  org,
  detail,
  delay,
  inView,
}: {
  period: string;
  title: string;
  org: string;
  detail?: string | string[];
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease }}
      className="relative pl-7"
    >
      <span className="absolute left-0 top-[5px] w-2 h-2 rounded-full border border-white/30 bg-black" />
      <p className="text-xs tracking-[0.2em] uppercase text-white/30 mb-1">{period}</p>
      <p className="text-base font-medium text-white leading-snug">{title}</p>
      <p className="text-sm text-white/40 mt-0.5">{org}</p>
      {Array.isArray(detail) ? (
        <ul className="mt-1 space-y-1">
          {detail.map((point, i) => (
            <li key={i} className="flex gap-2 text-sm text-white/30 leading-relaxed">
              <span className="mt-[6px] w-1 h-1 rounded-full bg-white/20 shrink-0" />
              {point}
            </li>
          ))}
        </ul>
      ) : detail ? (
        <p className="text-sm text-white/30 mt-1 leading-relaxed">{detail}</p>
      ) : null}
    </motion.div>
  );
}

function Timeline({ items, label, baseDelay, inView }: {
  items: typeof roles;
  label: string;
  baseDelay: number;
  inView: boolean;
}) {
  return (
    <div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: baseDelay - 0.05, ease }}
        className="text-xs tracking-[0.25em] uppercase text-white/20 mb-8"
      >
        {label}
      </motion.p>
      <div className="relative">
        <div className="absolute left-[3px] top-2 bottom-0 w-px bg-white/10" />
        <div className="space-y-10">
          {items.map((item, i) => (
            <TimelineItem key={i} {...item} delay={baseDelay + i * 0.08} inView={inView} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="px-8 pt-20 pb-12 md:px-16 border-t border-[#222]">
      <div className="max-w-6xl mx-auto">
        <motion.p
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.2em] uppercase text-white/40 mb-16"
        >
          Experience
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <Timeline items={roles} label="Work" baseDelay={0.1} inView={inView} />
          <Timeline items={education} label="Education" baseDelay={0.3} inView={inView} />
        </div>
      </div>
    </section>
  );
}