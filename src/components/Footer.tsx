import React from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-dark-900 border-t border-white/5 text-gray-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded bg-electric text-dark-900 font-display font-black text-xs flex items-center justify-center">
            TA
          </div>
          <div>
            <span className="text-white font-bold block">{PERSONAL_INFO.name}</span>
            <span className="text-gray-500 text-[10px]">Product Support Engineer · Euler Motors</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center gap-5 text-gray-400">
          <a href="#home" className="hover:text-electric transition-colors">Home</a>
          <a href="#about" className="hover:text-electric transition-colors">About</a>
          <a href="#experience" className="hover:text-electric transition-colors">Experience</a>
          <a href="#skills" className="hover:text-electric transition-colors">Skills</a>
          <a href="#projects" className="hover:text-electric transition-colors">Projects</a>
          <a href="#publication" className="hover:text-electric transition-colors">Publication</a>
          <a href="#achievements" className="hover:text-electric transition-colors">Achievements</a>
          <a href="#education" className="hover:text-electric transition-colors">Education</a>
          <a href="#contact" className="hover:text-electric transition-colors">Contact</a>
        </div>

        {/* Copyright */}
        <div className="text-gray-500 text-[11px] text-center sm:text-right">
          © {currentYear} Thangapandi Aditya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
