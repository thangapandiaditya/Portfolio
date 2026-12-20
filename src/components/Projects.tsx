import React from 'react';
import { Layers, Activity, Cpu, Sparkles, HardHat, Pill, ArrowUpRight, Binary } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

export const Projects: React.FC = () => {
  const featuredProject = PROJECTS.find(p => p.featured) as ProjectItem;
  const otherProjects = PROJECTS.filter(p => !p.featured);

  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'smart-vehicle':
        return <Activity className="w-5 h-5 text-electric" />;
      case 'assistive-comm':
        return <Binary className="w-5 h-5 text-electric" />;
      case 'safety-helmet':
        return <HardHat className="w-5 h-5 text-amber-400" />;
      case 'drug-inventory':
        return <Pill className="w-5 h-5 text-emerald-400" />;
      default:
        return <Cpu className="w-5 h-5 text-electric" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-dark-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Engineering Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Featured Engineering Projects
          </h2>
          <p className="mt-2 text-gray-400 text-sm max-w-xl">
            Selected engineering case studies across medical image intelligence, embedded automation, and systems architecture.
          </p>
        </div>

        {/* Featured Project: Brain Tumor Detection */}
        {featuredProject && (
          <div className="mb-14 p-8 sm:p-10 rounded-3xl bg-dark-800 border border-electric/40 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-electric/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/15 border border-electric/30 text-electric text-xs font-mono font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Final-Year Engineering Project
              </div>
              <span className="text-xs font-mono text-gray-400">
                {featuredProject.category}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  {featuredProject.title}
                </h3>
                <p className="text-gray-300 text-base leading-relaxed">
                  {featuredProject.description}
                </p>

                {/* Methodology Breakdown */}
                {featuredProject.methodology && (
                  <div className="p-5 rounded-2xl bg-dark-900/80 border border-white/10 space-y-3">
                    <span className="text-xs font-mono uppercase text-electric tracking-wider block">
                      Engineering Methodology & Architecture:
                    </span>
                    <ul className="space-y-2.5">
                      {featuredProject.methodology.map((step, sIdx) => (
                        <li key={sIdx} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-electric mt-1.5 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {featuredProject.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-md text-xs font-mono text-electric bg-electric/10 border border-electric/25"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Schematic visualization card */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-dark-900 border border-white/10 relative">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 pb-3 border-b border-white/5 mb-4">
                    <span>MRI Diagnostic Pipeline</span>
                    <span className="text-emerald-400">Dual-Module</span>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3 rounded-lg bg-dark-800 border border-white/5">
                      <div className="text-electric font-semibold mb-1">Module 1: Image Enhancement</div>
                      <div className="text-gray-400">Adaptive Wiener Filter → Noise reduction & RBF feature extraction</div>
                    </div>

                    <div className="flex justify-center text-gray-500">
                      ↓
                    </div>

                    <div className="p-3 rounded-lg bg-dark-800 border border-white/5">
                      <div className="text-electric font-semibold mb-1">Module 2: Detection & Segmentation</div>
                      <div className="text-gray-400">SVM Classification → CNN & K-means stage clustering</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 4 Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map(proj => (
            <div
              key={proj.id}
              className="p-6 sm:p-7 rounded-2xl bg-dark-800 border border-white/10 hover:border-electric/30 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-electric/10 group-hover:border-electric/30 transition-colors">
                    {getProjectIcon(proj.id)}
                  </div>
                  <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">
                    {proj.category}
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-2 group-hover:text-electric transition-colors">
                  {proj.title}
                </h4>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {proj.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {proj.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[11px] font-mono text-gray-400 bg-white/[0.03] border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
