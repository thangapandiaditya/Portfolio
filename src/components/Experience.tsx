import React from 'react';
import { Calendar, Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-dark-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Career History
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-2 text-gray-400 text-sm max-w-xl">
            Direct hands-on experience in commercial electric vehicle engineering, diagnostics, and root cause troubleshooting.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
          {EXPERIENCES.map((exp, idx) => {
            const isCurrent = idx === 0;
            return (
              <div key={exp.position} className="relative pl-6 sm:pl-10">
                {/* Timeline node */}
                <div
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    isCurrent
                      ? 'bg-electric border-dark-900 ring-4 ring-electric/20'
                      : 'bg-dark-900 border-gray-500'
                  }`}
                />

                {/* Date on desktop placed to left or card top */}
                <div className="md:absolute md:-left-44 md:top-0 md:w-36 md:text-right mb-2 md:mb-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-electric" />
                    <span>{exp.duration}</span>
                  </div>
                  {isCurrent && (
                    <span className="block text-[11px] font-mono text-emerald-400 font-semibold uppercase mt-0.5">
                      Current Role
                    </span>
                  )}
                </div>

                {/* Experience Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-dark-800 border border-white/10 shadow-xl hover:border-electric/30 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <span className="text-xs font-mono text-electric uppercase tracking-wider block mb-1">
                        {exp.company}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {exp.position}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/5 border border-white/10 text-gray-300">
                      {exp.type}
                    </span>
                  </div>

                  {/* Responsibilities list */}
                  <ul className="space-y-3 mt-5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
