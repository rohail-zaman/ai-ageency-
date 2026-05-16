"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Cpu, Activity, Database, Sparkles } from "lucide-react";

const FloatingCard = ({ 
  children, 
  className, 
  delay = 0, 
  duration = 5 
}: { 
  children: React.ReactNode; 
  className: string; 
  delay?: number; 
  duration?: number;
}) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ 
      y: [0, -20, 0],
      rotate: [0, 2, -2, 0]
    }}
    transition={{ 
      duration, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className={`absolute z-20 hidden lg:flex items-center gap-3 p-4 glass rounded-2xl border-brand-purple/20 ${className}`}
  >
    {children}
  </motion.div>
);

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[110vh] pt-32 pb-20 overflow-hidden px-4">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-purple/20 blur-[120px] rounded-full animate-slow-spin" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-violet/20 blur-[120px] rounded-full animate-slow-spin" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 blur-[150px] rounded-full" />

      {/* Floating AI Cards (Orbital) */}
      <FloatingCard className="top-[15%] left-[10%]" delay={0} duration={6}>
        <div className="w-10 h-10 rounded-xl bg-brand-purple/20 flex items-center justify-center">
          <Cpu className="w-5 h-5 text-brand-purple" />
        </div>
        <div>
          <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Neural Load</p>
          <p className="text-sm font-bold">2.4ms Latency</p>
        </div>
      </FloatingCard>

      <FloatingCard className="top-[25%] right-[15%]" delay={1} duration={7}>
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
          <Activity className="w-5 h-5 text-emerald-500" />
        </div>
        <div>
          <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Active Agents</p>
          <p className="text-sm font-bold">1,204 Parallel</p>
        </div>
      </FloatingCard>

      <FloatingCard className="bottom-[30%] left-[15%]" delay={2} duration={5.5}>
        <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
          <Database className="w-5 h-5 text-blue-500" />
        </div>
        <div>
          <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Data Processed</p>
          <p className="text-sm font-bold">4.2PB Optimized</p>
        </div>
      </FloatingCard>

      <FloatingCard className="bottom-[20%] right-[10%]" delay={0.5} duration={6.5}>
        <div className="w-10 h-10 rounded-xl bg-brand-violet/20 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-brand-violet" />
        </div>
        <div>
          <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">LLM Accuracy</p>
          <p className="text-sm font-bold">99.9% Reliable</p>
        </div>
      </FloatingCard>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 flex flex-col items-center text-center max-w-6xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-3 py-1 mb-8 text-xs font-medium border rounded-full border-white/10 bg-white/5 backdrop-blur-sm text-brand-violet"
        >
          <Zap className="w-3 h-3 fill-current" />
          <span>v2.0 is now live: Explore Neural Agents</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-9xl font-extrabold tracking-tighter mb-8 text-gradient leading-[0.9]"
        >
          Architecting <br /> Pure Intelligence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-2xl text-white/60 mb-12 max-w-3xl leading-relaxed font-medium"
        >
          We build autonomous AI systems that transform enterprise workflows. 
          From LLM orchestration to computer vision, we bring the future into production today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="flex items-center gap-2 px-10 py-5 text-xl font-bold text-white bg-brand-purple rounded-full hover:bg-brand-violet transition-all shadow-[0_0_40px_rgba(124,58,237,0.5)] group">
            Launch Your Agent
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-10 py-5 text-xl font-bold text-white glass rounded-full hover:bg-white/10 transition-all">
            See the Research
          </button>
        </motion.div>
      </motion.div>

      {/* Background Noise/Texture */}
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
