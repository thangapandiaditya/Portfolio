import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Education
          </h2>
          <p className="mt-2 text-gray-400 text-sm max-w-xl">
            Formal engineering foundations in Electronics & Communication Engineering and sciences.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-10">
          {EDUCATION.map((edu, idx) => {
            const isLatest = idx === 0;
            return (
              <div key={edu.degree} className="relative pl-6 sm:pl-10">
                {/* Timeline node */}
                <div
                  className={`absolute -left-[9px] top-2 w-4 h-4 rounded-full border-2 ${
                    isLatest
                      ? 'bg-electric border-dark-800 ring-4 ring-electric/20'
                      : 'bg-dark-800 border-gray-500'
                  }`}
                />

                {/* Duration on desktop */}
                <div className="md:absolute md:-left-44 md:top-1 md:w-36 md:text-right mb-2 md:mb-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-electric" />
                    <span>{edu.duration}</span>
                  </div>
                </div>

                {/* Education Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-dark-700/70 border border-white/10 hover:border-electric/30 transition-all shadow-lg">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-electric uppercase tracking-wider block mb-1">
                        {edu.institution}
                      </span>
                      <h3 className="text-xl font-display font-bold text-white">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-2">
                        <MapPin className="w-3.5 h-3.5 text-gray-500" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <div className="px-3.5 py-1.5 rounded-xl bg-electric/10 border border-electric/30 text-electric font-mono font-bold text-xs sm:text-sm">
                      {edu.grade}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
