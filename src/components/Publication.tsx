import React from 'react';
import { BookOpen, Award, CheckCircle2, FileText, Bookmark } from 'lucide-react';
import { PUBLICATION } from '../data/portfolio';

export const Publication: React.FC = () => {
  return (
    <section id="publication" className="py-24 bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Scholarly Contributions
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Research Publication
          </h2>
          <p className="mt-2 text-gray-400 text-sm max-w-xl">
            Peer-reviewed research accepted in international IEEE conference proceedings.
          </p>
        </div>

        {/* Publication Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-dark-700/80 border border-electric/40 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-electric/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-400/10 text-emerald-400 border border-emerald-400/30">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {PUBLICATION.status}
                </span>
                <span className="text-xs font-mono text-electric uppercase tracking-wider">
                  IEEE Madras Section
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-snug">
                "{PUBLICATION.title}"
              </h3>

              <div className="flex items-start gap-2.5 text-sm text-gray-300">
                <BookOpen className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                <span>{PUBLICATION.conference}</span>
              </div>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans pt-1">
                Authored research exploring deep learning models for continuous bidirectional translation between Indian sign-language gestures and vocal speech, improving assistive accessibility for speech and hearing-impaired communities.
              </p>
            </div>

            {/* Quick Badge / Meta Box */}
            <div className="w-full lg:w-72 p-5 rounded-2xl bg-dark-800 border border-white/10 shrink-0 space-y-3">
              <div className="text-xs font-mono uppercase text-gray-400 tracking-wider">Conference Details</div>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-gray-400 block font-mono text-[10px]">ORGANIZER</span>
                  <span className="font-medium text-white">IEEE ICETEA 2025</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-mono text-[10px]">SECTION</span>
                  <span className="font-medium text-electric">IEEE Madras Section</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-mono text-[10px]">DOMAIN</span>
                  <span className="font-medium text-gray-300">Deep Learning & Assistive Tech</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
