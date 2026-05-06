"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

const images = [
  "/gallery/1.jpg",
  "/gallery/2.jpg",
  "/gallery/3.jpg",
  "/gallery/4.jpg",
  "/gallery/5.jpg",
  "/gallery/6.jpg",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#111827] px-6 py-32"
    >
      {/* Ambient Glow */}
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#4B4038]/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Gallery"
          title="Fragments From The Darkness"
        />

        <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {images.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10"
            >
              <Image
                src={image}
                alt="Gallery Image"
                width={800}
                height={1000}
                className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 transition group-hover:opacity-90" />

              {/* Noise */}
              <div className="absolute inset-0 opacity-[0.04] mix-blend-screen">
                <div
                  className="h-full w-full bg-repeat"
                  style={{
                    backgroundImage:
                      "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}