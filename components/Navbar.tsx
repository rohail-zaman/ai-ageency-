"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 mx-auto mt-4 max-w-7xl glass rounded-full"
    >
      <div className="flex items-center gap-2">
        <Cpu className="w-8 h-8 text-brand-purple" />
        <span className="text-xl font-bold tracking-tighter">NEURALINK AI</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <Link href="#features" className="hover:text-white transition-colors">Features</Link>
        <Link href="#portfolio" className="hover:text-white transition-colors">Work</Link>
        <Link href="#about" className="hover:text-white transition-colors">About</Link>
        <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
      </div>

      <button className="px-5 py-2 text-sm font-semibold text-white bg-brand-purple rounded-full hover:bg-brand-violet transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)]">
        Get Started
      </button>
    </motion.nav>
  );
};

export default Navbar;
