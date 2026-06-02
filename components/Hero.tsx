"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function FadeUp({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-dvh flex flex-col justify-end px-8 pb-28 min-[390px]:pb-40 min-[414px]:pb-50 min-[430px]:pb-65 md:min-h-screen md:px-16 md:pb-40 lg:pb-24"
    >
      <div className="max-w-6xl">
        <FadeUp delay={0}>
          <Image
            src="/headshot.jpeg"
            alt="Sam Orouji"
            width={220}
            height={220}
            className="
              mb-8
              rounded-full
              object-cover
              w-44 h-44
              sm:w-48 sm:h-48
              md:w-58 md:h-58
            "
            style={{ filter: "grayscale(5%) contrast(.9)" }}
            loading="eager"
          />
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="text-[13vw] md:text-[10vw] font-bold leading-[0.9] tracking-tight uppercase text-white">
            Sam
          </h1>
        </FadeUp>
        <FadeUp delay={0.25}>
          <h1 className="text-[13vw] md:text-[10vw] font-bold leading-[0.9] tracking-tight uppercase text-white">
            Orouji
          </h1>
        </FadeUp>
        <FadeUp delay={0.4}>
          <p className="mt-6 text-xs tracking-[0.25em] uppercase text-white/50">
            Software Engineer / Atlanta
          </p>
        </FadeUp>
      </div>
    </section>
  );
}