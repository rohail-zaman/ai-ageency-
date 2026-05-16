"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
}

const projects: Project[] = [
  {
    id: "01",
    title: "Aether Engine",
    category: "Financial Forecasting",
    description: "Real-time neural network for high-frequency trading and market sentiment analysis.",
    tags: ["PyTorch", "Next.js", "AWS"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000",
    demoUrl: "#",
  },
  {
    id: "02",
    title: "NeuroDoc",
    category: "Legal Analysis AI",
    description: "Autonomous legal researcher capable of processing thousands of documents in seconds.",
    tags: ["GPT-4", "LangChain", "Python"],
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000",
    demoUrl: "#",
  },
  {
    id: "03",
    title: "Synthesis CRM",
    category: "Predictive Analytics",
    description: "Next-gen customer relations platform using generative AI to predict churn and intent.",
    tags: ["TensorFlow", "React", "Node.js"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000",
    demoUrl: "#",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      className="group relative flex flex-col gap-6"
    >
      {/* Project Number & Category */}
      <div className="flex justify-between items-end">
        <span className="text-5xl font-black text-white/5 tracking-tighter leading-none">
          {project.id}
        </span>
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-violet">
          {project.category}
        </span>
      </div>

      {/* Image Container with Cinematic Preview */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] glass border border-white/10 group-hover:border-brand-purple/50 transition-colors duration-500">
        <motion.img 
          src={project.image} 
          alt={project.title}
          initial={{ scale: 1, x: 0, y: 0 }}
          whileHover={{ 
            scale: 1.15,
            x: -20,
            y: -10,
            transition: { duration: 2, ease: "easeOut" }
          }}
          className="object-cover w-full h-full grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
        />
        
        {/* Hover Overlay with Buttons */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-4 backdrop-blur-sm">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-white text-black font-bold rounded-full flex items-center gap-2 shadow-2xl"
          >
            Live Demo <ArrowUpRight className="w-4 h-4" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 glass text-white font-bold rounded-full flex items-center gap-2"
          >
            Case Study <ExternalLink className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3">
        <h3 className="text-3xl font-bold tracking-tight text-gradient">
          {project.title}
        </h3>
        <p className="text-white/50 leading-relaxed line-clamp-2 group-hover:text-white/70 transition-colors">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {project.tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 rounded-full text-white/40 group-hover:text-white/80 group-hover:border-brand-purple/30 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter"
          >
            Luxury Proof-of-Concept
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-xl font-medium leading-relaxed"
          >
            Where cutting-edge neural architectures meet unparalleled user experience. 
            Discover the future we've already built.
          </motion.p>
        </div>
        <motion.button 
          whileHover={{ x: 5 }}
          className="group flex items-center gap-4 text-sm font-bold tracking-[0.2em] uppercase text-brand-violet"
        >
          Explore Full Archive 
          <div className="w-12 h-12 rounded-full border border-brand-purple/30 flex items-center justify-center group-hover:bg-brand-purple/10 transition-all">
            →
          </div>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
