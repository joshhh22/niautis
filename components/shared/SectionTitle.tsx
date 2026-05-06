"use client";

import { motion } from "framer-motion";

interface Props {
  subtitle: string;
  title: string;
}

export default function SectionTitle({
  subtitle,
  title,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-16 text-center"
    >
      <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[#9A8678]">
        {subtitle}
      </p>

      <h2 className="text-4xl font-semibold text-white md:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
}