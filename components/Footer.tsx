"use client";

import React from "react";
import { Cpu } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Cpu className="w-6 h-6 text-brand-purple" />
          <span className="text-lg font-bold tracking-tighter uppercase">Neuralink AI</span>
        </div>
        
        <div className="flex gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        
        <p className="text-sm text-white/20">
          © 2026 Neuralink AI Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
