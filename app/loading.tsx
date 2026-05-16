"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030014]">
      <div className="relative flex flex-col items-center gap-8">
        {/* Animated Glow Logo Placeholder */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-24 h-24 rounded-full bg-brand-purple blur-2xl"
        />
        
        <div className="flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white text-sm font-bold tracking-[0.4em] uppercase mb-4"
          >
            Neuralink AI
          </motion.p>
          <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear"
              }}
              className="w-full h-full bg-gradient-to-r from-transparent via-brand-purple to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
