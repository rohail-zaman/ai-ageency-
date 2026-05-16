"use client";

import React, { useRef } from "react";
import { 
  motion, 
  useMotionValue, 
  useSpring, 
  useTransform, 
  useMotionTemplate 
} from "framer-motion";
import { Brain, Cpu, LineChart, ShieldCheck, LucideIcon } from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  className: string;
}

const features: Feature[] = [
  {
    title: "Neural Orchestration",
    description: "Multi-agent systems that coordinate complex task execution with zero latency and high precision.",
    icon: Brain,
    className: "md:col-span-2",
  },
  {
    title: "Secure LLM Ops",
    description: "Enterprise-grade privacy layers for your proprietary data models and secure inference.",
    icon: ShieldCheck,
    className: "md:col-span-1",
  },
  {
    title: "Custom RAG Pipelines",
    description: "Domain-specific knowledge retrieval at lightning speed with semantic accuracy.",
    icon: LineChart,
    className: "md:col-span-1",
  },
  {
    title: "Autonomous Agents",
    description: "Self-correcting AI workers that handle end-to-end business workflows without human intervention.",
    icon: Cpu,
    className: "md:col-span-2",
  },
];

const ServiceCard = ({ feature, index }: { feature: Feature; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values for mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for rotation
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 20 });

  // Parallax for icon
  const iconX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });
  const iconY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  // Dynamic glow effect
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 150, damping: 20 });
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 150, damping: 20 });
  const background = useMotionTemplate`radial-gradient(600px circle at ${glowX}% ${glowY}%, rgba(124, 58, 237, 0.15), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate normalized mouse position (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative group p-8 rounded-[2.5rem] glass overflow-hidden transition-colors hover:border-brand-purple/40 ${feature.className}`}
    >
      {/* Interactive Glow */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full" style={{ transform: "translateZ(50px)" }}>
        <motion.div 
          style={{ x: iconX, y: iconY }}
          className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center mb-8 border border-brand-purple/20 group-hover:scale-110 transition-transform"
        >
          <feature.icon className="w-8 h-8 text-brand-purple" />
        </motion.div>
        
        <h3 className="text-3xl font-bold mb-4 tracking-tight group-hover:text-brand-violet transition-colors">
          {feature.title}
        </h3>
        
        <p className="text-white/50 leading-relaxed text-lg max-w-md group-hover:text-white/70 transition-colors">
          {feature.description}
        </p>

        <div className="mt-auto pt-8 flex items-center gap-2 text-brand-violet font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          Learn More 
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>

      {/* Bottom Border Glow */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-purple/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-32 px-6 max-w-7xl mx-auto perspective-1000">
      <div className="text-center mb-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter"
        >
          Intelligence Redefined
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/40 text-xl max-w-2xl mx-auto font-medium"
        >
          Our specialized neural frameworks are built to solve the most complex 
          enterprise challenges with autonomous precision.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <ServiceCard key={index} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Features;
