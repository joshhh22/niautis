"use client";

import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

const members = [
  {
    name: "Joshua",
    role: "Game Director, Progammer, 3D Design",
    desc: "Narrative design, worldbuilding, psychological horror concept.",
  },
  {
    name: "Fadlan",
    role: "Visual Artist, Scriptwriter, Programmer",
    desc: "Gameplay systems, interaction mechanics, AI behavior.",
  },
  {
    name: "Coming Soon",
    role: "",
    desc: "",
  },
];

export default function Members() {
  return (
    <section
      id="members"
      className="bg-[#202940] px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          subtitle="The Team"
          title="The Minds Behind The Fear"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-[#CAAA98]/30"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#CAAA98]/10 blur-3xl" />
              </div>

              <div className="relative z-10">
                {/* Fake Avatar */}
                <div className="mb-6 h-20 w-20 rounded-full border border-[#9A8678]/30 bg-gradient-to-br from-[#4B4038] to-[#202940]" />

                <h3 className="text-2xl font-semibold text-white">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[#CAAA98]">
                  {member.role}
                </p>

                <p className="mt-6 leading-7 text-zinc-400">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 