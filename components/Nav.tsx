"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = ["Experience", "Projects", "Contact"];

function smoothScrollTo(target: HTMLElement | null, duration = 400) {
  if (!target) return;
  const start = window.scrollY;
  const end = target.getBoundingClientRect().top + window.scrollY;
  const distance = end - start;
  let startTime: number | null = null;

  const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function step(now: number) {
    if (!startTime) startTime = now;
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, start + distance * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="left-0 right-0 z-50 transition-all duration-400"
      style={{
        top: "1rem",
        padding: "1.5rem 2rem",
        borderBottom: scrolled || menuOpen ? "1px solid #222" : "1px solid transparent",
        background: scrolled || menuOpen ? "rgba(0,0,0,0.92)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(8px)" : "none",
      }}
    >
      <div className="flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo(document.getElementById("hero"), 400);
          }}
          className="text-xs tracking-[0.2em] uppercase text-white hover:opacity-60 transition-opacity"
        >
          Sam Orouji
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(document.getElementById(item.toLowerCase()));
              }}
              className="text-xs tracking-[0.2em] uppercase text-white hover:opacity-60 transition-opacity"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Hamburger button (mobile) */}
        <button
          className="md:hidden relative w-6 h-5 flex flex-col justify-between"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="block w-full h-[1.5px] bg-white origin-center"
            animate={menuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-full h-[1.5px] bg-white"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-full h-[1.5px] bg-white origin-center"
            animate={menuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div
              className="flex items-center justify-center gap-12 max-[376px]:gap-7 pt-6 mt-6"
            >
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    setTimeout(() => {
                      smoothScrollTo(document.getElementById(item.toLowerCase()));
                    }, 50);
                  }}
                  className="text-xs max-[375px]:text-[10px] tracking-[0.2em] max-[375px]:tracking-[0.15em] uppercase text-white hover:opacity-60 transition-opacity"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}