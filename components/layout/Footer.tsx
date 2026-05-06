"use client";

import {
  Camera,
  Play,
  Ghost,
} from "lucide-react";



export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0d1320] px-6 py-20">
      {/* Glow */}
      <div className="absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-[#4B4038]/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
        {/* LEFT */}
        <div>
          <h2 className="text-3xl font-semibold tracking-[0.25em] text-white">
            NIAUTIS
          </h2>

          <p className="mt-4 max-w-md leading-7 text-zinc-500">
            Crafting psychological horror experiences inspired by fear,
            silence, and distorted memories.
          </p>
        </div>

        {/* CENTER */}
        <div className="flex items-center gap-5">
          <a
            href="#"
            className="rounded-full border border-white/10 bg-white/5 p-4 text-zinc-400 backdrop-blur-md transition hover:border-[#CAAA98]/40 hover:text-white"
          >
            <Camera className="h-5 w-5" />
          </a>

          <a
            href="#"
            className="rounded-full border border-white/10 bg-white/5 p-4 text-zinc-400 backdrop-blur-md transition hover:border-[#CAAA98]/40 hover:text-white"
          >
            <Play className="h-5 w-5" />
          </a>

          <a
            href="#"
            className="rounded-full border border-white/10 bg-white/5 p-4 text-zinc-400 backdrop-blur-md transition hover:border-[#CAAA98]/40 hover:text-white"
          >
            <Ghost className="h-5 w-5" />
          </a>
        </div>

        {/* RIGHT */}
        <div className="text-center md:text-right">
          <p className="text-sm uppercase tracking-[0.3em] text-[#9A8678]">
            Entering fear through story.
          </p>

          <p className="mt-4 text-zinc-600">
            © 2026 Niautis Studio
          </p>
        </div>
      </div>
    </footer>
  );
}