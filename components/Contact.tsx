"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="px-8 pt-20 pb-12 md:px-16 border-t border-[#222]">
      <motion.p
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="text-xs tracking-[0.2em] uppercase text-white/40 mb-16"
      >
        Contact
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease }}
        >
          <p className="text-2xl md:text-3xl font-semibold text-white leading-snug">
            Let&apos;s build something.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="flex flex-col gap-6"
        >
          <SweepLink href="mailto:sorouji3@gatech.edu">
            sorouji3[AT]gatech.edu
          </SweepLink>
          <SweepLink href="https://github.com/sam-orouji" external>
            GitHub
          </SweepLink>
          <SweepLink href="https://linkedin.com/in/samorouji19" external>
            LinkedIn
          </SweepLink>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-24 mb-8 pt-8 border-t border-[#222] flex items-center justify-between"
      >
        <span className="text-xs tracking-[0.2em] uppercase text-white/20">
          Sam Orouji
        </span>
        <span className="text-xs tracking-[0.2em] uppercase text-white/20">
          {new Date().getFullYear()}
        </span>
      </motion.div>
    </section>
  );
}

function SweepLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative w-fit text-sm tracking-[0.1em] uppercase text-white/60 hover:text-white transition-colors"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
    </a>
  );
}