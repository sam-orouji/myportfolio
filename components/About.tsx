"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="px-8 pt-20 pb-4 md:px-16 border-t border-[#222]">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xs tracking-[0.2em] uppercase text-white/40 mb-16"
          ref={ref}
        >
          About
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            <p className="section-text">
              Third year computer engineering student at Georgia Tech focused on building
              systems that are fast, reliable, and purposeful.
            </p>
            <p className="section-text mt-6">
              Working at the intersection of hardware and software from embedded
              systems and FPGA design to full-stack applications and machine learning.
            </p>
            <p className="section-text mt-6">
              Interested in defense tech, autonomy, entrepreneurship and tools that solve
              hard problems at scale.
            </p>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="relative max-w-sm"
          >
          </motion.div>
        </div>
      </div>
    </section>
  );
}