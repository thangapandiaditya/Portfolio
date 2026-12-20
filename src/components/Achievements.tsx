import React from 'react';
import { Trophy, Medal, Award, Calendar, MapPin } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 bg-dark-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Competitive Excellence
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Hackathons & Achievements
          </h2>
          <p className="mt-2 text-gray-400 text-sm max-w-xl">
            Award-winning prototype developments in national hackathons and collegiate technical symposiums.
          </p>
        </div>

        {/* 5 Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => {
            const hasAward = Boolean(ach.award);
            return (
              <div
                key={ach.event}
                className={`p-6 rounded-2xl bg-dark-800 border transition-all flex flex-col justify-between ${
                  hasAward
                    ? 'border-amber-400/30 hover:border-amber-400/60 shadow-lg shadow-amber-400/5'
                    : 'border-white/10 hover:border-electric/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`p-2.5 rounded-xl ${
                        hasAward
                          ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                          : 'bg-electric/10 text-electric border border-electric/20'
                      }`}
                    >
                      {hasAward ? <Trophy className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ach.date}</span>
                    </div>
                  </div>

                  {ach.award && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30 mb-2">
                      🏆 {ach.award}
                    </span>
                  )}

                  <h3 className="text-lg font-display font-bold text-white mb-1">
                    {ach.event}
                  </h3>

                  <div className="text-xs font-mono text-electric mb-3">
                    {ach.institution}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
