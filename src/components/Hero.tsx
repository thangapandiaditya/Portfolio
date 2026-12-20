import React, { useState } from 'react';
import { FileDown, ArrowRight, Mail, Phone, ExternalLink, ShieldCheck, Zap, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Hero: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex items-center bg-[#080b0f] overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-electric/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-electric/10 border border-electric/20 text-electric text-xs font-mono tracking-wider uppercase w-fit">
              <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
              Available for Opportunities & Technical Inquiries
            </div>

            <div>
              <p className="text-gray-400 font-mono text-sm tracking-wider uppercase mb-1">
                Hello, I am
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.08]">
                {PERSONAL_INFO.name}
              </h1>
              <div className="mt-3 text-lg sm:text-xl font-medium text-electric">
                {PERSONAL_INFO.title}
              </div>
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed border-l-2 border-electric/40 pl-4 py-1">
              "Hands-on Product Support Engineer at <strong className="text-white font-semibold">Euler Motors</strong> diagnosing, analysing, and troubleshooting electric commercial vehicle systems, with focused expertise across BMS, VCU, MCU, OBC, and CAN communication."
            </p>

            {/* Quick Contact Chips */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
              <a 
                href={`mailto:${PERSONAL_INFO.email}`} 
                className="inline-flex items-center gap-1.5 hover:text-electric transition-colors bg-white/[0.03] px-3 py-1.5 rounded-md border border-white/5"
              >
                <Mail className="w-3.5 h-3.5 text-electric" />
                {PERSONAL_INFO.email}
              </a>
              <a 
                href={`tel:${PERSONAL_INFO.phone}`} 
                className="inline-flex items-center gap-1.5 hover:text-electric transition-colors bg-white/[0.03] px-3 py-1.5 rounded-md border border-white/5"
              >
                <Phone className="w-3.5 h-3.5 text-electric" />
                {PERSONAL_INFO.phone}
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Thangapandi_Aditya_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-electric text-dark-900 hover:bg-sky-300 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-electric/20"
              >
                <FileDown className="w-4 h-4" />
                <span>View & Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-electric/40 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 text-electric" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Actual Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-72 sm:w-80 md:w-96 aspect-[4/5] rounded-3xl p-2 bg-gradient-to-b from-electric/30 via-white/5 to-white/0 border border-white/10 shadow-2xl">
              
              {/* Photo Frame Container */}
              <div className="w-full h-full rounded-[22px] overflow-hidden bg-dark-800 relative group flex items-center justify-center border border-white/10">
                {!imageError ? (
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center text-gray-400">
                    <div className="w-20 h-20 rounded-full bg-electric/10 border border-electric/30 flex items-center justify-center text-electric mb-4">
                      <User className="w-10 h-10" />
                    </div>
                    <span className="font-semibold text-white text-base">Thangapandi Aditya</span>
                    <span className="text-xs text-gray-400 font-mono mt-1">
                      Upload photograph to:
                    </span>
                    <code className="text-[11px] text-electric bg-dark-900 px-2 py-1 rounded mt-2 border border-electric/20 font-mono">
                      public/images/profile.jpg
                    </code>
                  </div>
                )}

                {/* Subtle vignette / overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Badge 1: Current Role */}
              <div className="absolute -bottom-4 -left-4 bg-dark-800/95 backdrop-blur-md border border-electric/40 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-electric/15 text-electric flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-gray-400 leading-none">Specialization</div>
                  <div className="text-xs font-semibold text-white mt-1">EV Diagnostics & CAN</div>
                </div>
              </div>

              {/* Floating Badge 2: Organization */}
              <div className="absolute -top-3 -right-3 bg-dark-800/95 backdrop-blur-md border border-white/15 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-white">Euler Motors</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
