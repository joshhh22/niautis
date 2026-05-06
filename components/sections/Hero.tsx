"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Navbar from "../layout/Navbar";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-[#202940]">
      <Navbar />

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4B4038]/40 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#202940_70%)]" />
      </div>

      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-screen">
        <div
          className="h-full w-full bg-repeat"
          style={{
            backgroundImage:
              "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-4 text-sm uppercase tracking-[0.4em] text-[#9A8678]"
        >
          Indonesian Indie Horror Game Studio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.15em" }}
          transition={{ duration: 1.5 }}
          className="max-w-5xl text-5xl font-bold leading-tight text-white md:text-7xl"
        >
          ENTER
          <br />
          THE NIGHTMARE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 max-w-xl text-sm leading-7 text-zinc-400 md:text-base"
        >
          Niautis is a small and newly established indie horror studio focused on creating immersive psychological nightmares through interactive storytelling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-10"
        >
          <a
            href="#featured-game"
            className="rounded-full border border-[#9A8678]/40 bg-white/5 px-8 py-4 text-sm uppercase tracking-[0.25em] text-white backdrop-blur-md transition hover:border-[#CAAA98] hover:bg-white/10"
          >
            Explore Game
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 text-[#9A8678]" />
      </motion.div>
    </section>
  );
}