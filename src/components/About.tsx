import React from 'react';
import { UserCheck, Cpu, BatteryCharging, Network, Award, GraduationCap, MapPin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-dark-800 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-2">
            <span className="w-6 h-[1px] bg-electric" />
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Engineering Precision in EV Diagnostics
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Summary Text */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="p-8 rounded-2xl bg-dark-700/60 border border-white/10 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-electric/5 rounded-full blur-2xl pointer-events-none" />
              <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-sans">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Core Competency Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div className="p-5 rounded-xl bg-dark-700/40 border border-white/5 flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-electric/10 text-electric">
                  <BatteryCharging className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">BMS & High Voltage</h4>
                  <p className="text-xs text-gray-400 mt-1">Cell-voltage balancing, SOC abnormalities, fault isolation</p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-dark-700/40 border border-white/5 flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-electric/10 text-electric">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">CAN Network Analysis</h4>
                  <p className="text-xs text-gray-400 mt-1">Message tracing with PCAN View, packet loss, bus-off faults</p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-dark-700/40 border border-white/5 flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-electric/10 text-electric">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">VCU & MCU Integration</h4>
                  <p className="text-xs text-gray-400 mt-1">Diagnostics across OBC, DC-DC, and propulsion controllers</p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-dark-700/40 border border-white/5 flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-electric/10 text-electric">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Field & Engineering Liaison</h4>
                  <p className="text-xs text-gray-400 mt-1">Root cause analysis (RCA), PDI, technical service reporting</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-6 rounded-2xl bg-dark-700/80 border border-white/10 shadow-lg">
              <h3 className="text-sm font-mono uppercase tracking-wider text-electric mb-4 flex items-center gap-2">
                Professional Overview
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                  <UserCheck className="w-4 h-4 text-electric mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono text-gray-400">Current Role</span>
                    <span className="font-medium text-white">Product Support Engineer</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                  <Award className="w-4 h-4 text-electric mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono text-gray-400">Company</span>
                    <span className="font-medium text-white">Euler Motors</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                  <GraduationCap className="w-4 h-4 text-electric mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono text-gray-400">Education</span>
                    <span className="font-medium text-white">B.Tech in ECE (9.23 CGPA)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                  <MapPin className="w-4 h-4 text-electric mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono text-gray-400">Location</span>
                    <span className="font-medium text-white">Kavali, Andhra Pradesh, India</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-white/5">
                  <Mail className="w-4 h-4 text-electric mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono text-gray-400">Direct Email</span>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="font-medium text-gray-200 hover:text-electric transition-colors break-all">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-electric mt-0.5" />
                  <div>
                    <span className="block text-xs font-mono text-gray-400">Phone Contact</span>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="font-medium text-gray-200 hover:text-electric transition-colors">
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
