"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Layers, MessageSquare, Sparkles } from "lucide-react";

const logos = [
  { icon: Code2, name: "GitHub" },
  { icon: MessageSquare, name: "Slack" },
  { icon: Layers, name: "Figma" },
  { icon: Sparkles, name: "Neural" },
  { icon: Globe, name: "Global" },
];

const SocialProof = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-medium text-white/40 uppercase tracking-[0.2em] mb-12">
          Empowering industry leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-white/30 hover:text-white/80 transition-colors cursor-pointer group"
            >
              <logo.icon className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <span className="text-xl font-semibold tracking-tighter">{logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
