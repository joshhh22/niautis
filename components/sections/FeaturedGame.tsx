"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Skull,
  Gamepad2,
  Ghost,
} from "lucide-react";

import SectionTitle from "../shared/SectionTitle";

const tags = [
  "Psychological Horror",
  "Singleplayer",
  "Atmospheric",
];

export default function FeaturedGame() {
  return (
    <section
      id="featured-game"
      className="relative overflow-hidden bg-[#161d2d] px-6 py-32"
    >
      {/* Ambient Background */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#4B4038]/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Featured Game"
          title="Sumanto: Malam Terakhir"
        />

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="group relative"
          >
            {/* Glow */}
            <div className="absolute -inset-5 rounded-[2rem] bg-[#CAAA98]/10 blur-2xl transition duration-500 group-hover:bg-[#CAAA98]/20" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <Image
                src="/images/game-preview.jpg"
                alt="Featured Game"
                width={1200}
                height={800}
                className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />

              {/* Status */}
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-red-500/30 bg-black/40 px-4 py-2 backdrop-blur-md">
                <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />

                <span className="text-xs uppercase tracking-[0.2em] text-red-300">
                  In Development
                </span>
              </div>
            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-3 text-[#CAAA98]">
              <Ghost className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.3em]">
                Psychological Horror Experience
              </p>
            </div>

            <h3 className="max-w-xl text-5xl font-semibold leading-tight text-white">
              A quiet night shift turns into a nightmare no one can escape.
            </h3>

            <p className="mt-8 max-w-xl leading-8 text-zinc-400">
              Sumanto: Malam Terakhir is a psychological horror game inspired by one of Indonesia’s most disturbing real-life stories. Players experience a tense and haunting journey through isolation, fear, and the unraveling mind of a man trapped within his final night.

            </p>

            <p className="mt-6 max-w-xl leading-8 text-zinc-500">
              Strange customers, flickering lights, distorted sounds, and unsettling encounters blur the line between reality and paranoia. As the night progresses, players uncover terrifying clues connected to Sumanto and the dark secrets hidden behind the silence of the empty supermarket.

Inspired by grounded Indonesian horror and psychological tension, the game focuses on fear created by human presence, isolation, and the feeling that something is watching from the shadows.
            </p>

            {/* TAGS */}
            <div className="mt-10 flex flex-wrap gap-3">
              {tags.map((tag) => (
                <div
                  key={tag}
                  className="rounded-full border border-[#9A8678]/20 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur-md"
                >
                  {tag}
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="mt-12 flex flex-wrap gap-4">
              <button className="group flex items-center gap-3 rounded-full bg-[#CAAA98] px-7 py-4 text-sm font-medium uppercase tracking-[0.2em] text-[#202940] transition hover:scale-105">
                <Play className="h-4 w-4 transition group-hover:translate-x-1" />
                Watch Trailer
              </button>

              <button className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:border-[#CAAA98]/40">
                <Gamepad2 className="h-4 w-4" />
                Steam Soon
              </button>
            </div>

            {/* Extra Info */}
            <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#9A8678]">
                  Genre
                </p>

                <p className="mt-3 text-zinc-300">
                  Psychological Horror
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#9A8678]">
                  Engine
                </p>

                <p className="mt-3 text-zinc-300">
                  Unity
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#9A8678]">
                  Platform
                </p>

                <p className="mt-3 text-zinc-300">
                  PC / Steam
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#9A8678]">
                  Status
                </p>

                <p className="mt-3 flex items-center gap-2 text-zinc-300">
                  <Skull className="h-4 w-4 text-red-400" />
                  Active Development
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}