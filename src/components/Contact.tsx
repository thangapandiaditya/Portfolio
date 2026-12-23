import React from 'react';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-dark-900 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            Get In Touch
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Let's Connect
          </h2>

          <p className="mt-2 text-gray-300 text-base max-w-xl">
            Have an opportunity or engineering project in mind? Let's connect.
          </p>
        </div>

        {/* Contact Details & Links */}
        <div className="max-w-2xl">
          <div className="p-8 rounded-3xl bg-dark-800 border border-white/10 shadow-xl space-y-6">

            <h3 className="text-lg font-display font-bold text-white">
              Direct Contact Channels
            </h3>

            <div className="space-y-4">

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/60 border border-white/5 hover:border-electric/40 hover:bg-dark-700 transition-all group"
              >
                <div className="p-3 rounded-lg bg-electric/10 text-electric group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block">Email Address</span>
                  <span className="text-sm font-medium text-white group-hover:text-electric transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/60 border border-white/5 hover:border-electric/40 hover:bg-dark-700 transition-all group"
              >
                <div className="p-3 rounded-lg bg-electric/10 text-electric group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block">Phone Number</span>
                  <span className="text-sm font-medium text-white group-hover:text-electric transition-colors">
                    {PERSONAL_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/60 border border-white/5 hover:border-electric/40 hover:bg-dark-700 transition-all group"
              >
                <div className="p-3 rounded-lg bg-electric/10 text-electric group-hover:scale-105 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block">LinkedIn Profile</span>
                  <span className="text-sm font-medium text-white group-hover:text-electric transition-colors">
                    LinkedIn Profile
                  </span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-dark-700/60 border border-white/5 hover:border-electric/40 hover:bg-dark-700 transition-all group"
              >
                <div className="p-3 rounded-lg bg-electric/10 text-electric group-hover:scale-105 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-gray-400 block">GitHub Profile</span>
                  <span className="text-sm font-medium text-white group-hover:text-electric transition-colors">
                    GitHub Repository
                  </span>
                </div>
              </a>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
