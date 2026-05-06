"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const links = [
  { name: "About", href: "#about" },
  { name: "Members", href: "#members" },
  { name: "Game", href: "#featured-game" },
  { name: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-xl font-semibold tracking-[0.3em] text-white"
        >
          NIAUTIS
        </Link>

        <nav className="hidden gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-[0.2em] text-zinc-300 transition hover:text-[#CAAA98]"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}