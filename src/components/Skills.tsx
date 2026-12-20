import React from 'react';
import { Cpu, Wrench, ShieldAlert, Radio, Code2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

export const Skills: React.FC = () => {
  const getIcon = (category: string) => {
    switch (category) {
      case 'EV Systems':
        return <Cpu className="w-5 h-5 text-electric" />;
      case 'Diagnostics and Tools':
        return <Wrench className="w-5 h-5 text-electric" />;
      case 'Technical Capabilities':
        return <ShieldAlert className="w-5 h-5 text-electric" />;
      case 'Embedded Systems':
        return <Radio className="w-5 h-5 text-electric" />;
      default:
        return <Code2 className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Core Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Technical Skills & Diagnostics
          </h2>
          <p className="mt-2 text-gray-400 text-sm max-w-xl">
            Specialized automotive systems diagnostics and embedded engineering expertise, with foundational software proficiencies.
          </p>
        </div>

        {/* Primary EV & Diagnostics (High Priority Section) */}
        <div className="mb-8">
          <div className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
            Specialized EV & Diagnostic Engineering (Primary Focus)
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.filter(c => c.priority === 'high').map(cat => (
              <div
                key={cat.category}
                className="p-6 rounded-2xl bg-dark-700/80 border border-electric/30 hover:border-electric/60 transition-all shadow-lg hover:shadow-electric/10 group"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-electric/10 border border-electric/20 group-hover:scale-105 transition-transform">
                    {getIcon(cat.category)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-lg">
                      {cat.category}
                    </h3>
                    <span className="text-[10px] font-mono text-electric tracking-wider uppercase">
                      Core Specialization
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-electric/10 text-electric border border-electric/25 hover:bg-electric hover:text-dark-900 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary: Embedded & Programming (Normal Priority Section) */}
        <div>
          <div className="text-xs font-mono uppercase text-gray-400 tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gray-500" />
            Embedded Systems & Software Capabilities
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.filter(c => c.priority !== 'high').map(cat => (
              <div
                key={cat.category}
                className="p-6 rounded-2xl bg-dark-700/40 border border-white/5 hover:border-white/15 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    {getIcon(cat.category)}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white text-base">
                      {cat.category}
                    </h3>
                    <span className="text-[10px] font-mono text-gray-400 tracking-wider uppercase">
                      Technical Foundation
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-gray-300 bg-white/[0.04] border border-white/10 hover:border-gray-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
