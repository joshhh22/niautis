"use client";

import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#1b2336] px-6 py-32"
    >
      {/* Ambient Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#4B4038]/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionTitle
          subtitle="About Studio"
          title="Welcome"
        />

        <div className="grid gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h3 className="mb-6 text-2xl font-semibold text-white">
              Who We Are
            </h3>

            <p className="leading-8 text-zinc-300">
              Niautis is a newly established indie horror game studio founded in 2026 by two vocational high school students driven by a deep passion for horror storytelling and psychological fear.
            </p>

            <p className="mt-6 leading-8 text-zinc-400">
              Inspired by games such as Fears to Fathom, Tales Beyond The Tomb, Chilla’s Art, and analogue horror experiences, we aim to create immersive stories that linger in the player’s mind long after the screen fades to black.

Through liminal spaces, urban legends, unsettling atmospheres, and emotional narratives, Niautis transforms fear into interactive experiences built from imagination, mystery, and our love for horror lore.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl border border-[#9A8678]/20 bg-gradient-to-br from-[#4B4038]/40 to-[#202940]/40 p-8"
          >
            <div>
              <h3 className="mb-6 text-2xl font-semibold text-white">
                Studio Vision
              </h3>

              <p className="leading-8 text-zinc-300">
                We believe horror is not only about ghosts or supernatural entities.
              </p>

              <p className="mt-6 leading-8 text-zinc-400">
                For us, true fear comes from humans, trauma, isolation, manipulation, violence, distorted memories, and the terrifying reality that evil can exist within ordinary people.

Niautis aims to create a new generation of Indonesian horror games inspired by local folklore, urban stories, and real psychological terror — not focused on mystical creatures, but on grounded fear that feels disturbingly real.

Through atmospheric storytelling and emotional tension, we want to present Indonesian horror in a more immersive, realistic, and revolutionary way.
              </p>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-sm uppercase tracking-[0.3em] text-[#CAAA98]">
                “Entering fear through story.”
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}