"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#030014] flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10"
      >
        <h1 className="text-[12rem] font-black text-white/5 leading-none tracking-tighter absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          404
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">
          Entity Not Found
        </h2>
        <p className="text-white/40 text-lg mb-12 max-w-md mx-auto leading-relaxed">
          The neural coordinates you are searching for do not exist within our current infrastructure.
        </p>
        <Link 
          href="/" 
          className="px-8 py-4 bg-brand-purple text-white font-bold rounded-full hover:bg-brand-violet transition-all shadow-[0_0_30px_rgba(124,58,237,0.4)]"
        >
          Return to Neuralink
        </Link>
      </motion.div>
      
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
    </div>
  );
}
