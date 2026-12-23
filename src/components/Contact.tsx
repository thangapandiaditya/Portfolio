import React from 'react';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Contact: React.FC = () => {
  const contacts = [
    {
      label: 'Email Address',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
    },
    {
      label: 'Phone Number',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone}`,
      icon: Phone,
    },
    {
      label: 'LinkedIn Profile',
      value: 'Visit LinkedIn Profile',
      href: PERSONAL_INFO.linkedin,
      icon: Linkedin,
    },
    {
      label: 'GitHub Profile',
      value: 'Visit GitHub Profile',
      href: PERSONAL_INFO.github,
      icon: Github,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-dark-900 border-t border-white/5 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center justify-center gap-2 font-mono text-xs text-electric uppercase tracking-widest mb-3">
            <span className="w-6 h-[1px] bg-electric" />
            Get In Touch
            <span className="w-6 h-[1px] bg-electric" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Let's Connect
          </h2>

          <p className="mt-3 text-gray-300 text-base max-w-xl mx-auto">
            Have an opportunity or engineering project in mind? Let's connect.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.label.includes('Profile') ? '_blank' : undefined}
                rel={contact.label.includes('Profile') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-5 p-6 sm:p-8 rounded-2xl bg-dark-800 border border-white/10 hover:border-electric/50 hover:bg-dark-700 transition-all duration-300 group"
              >
                <div className="shrink-0 p-4 rounded-xl bg-electric/10 text-electric group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="min-w-0">
                  <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                    {contact.label}
                  </span>

                  <span className="text-sm sm:text-base font-semibold text-white group-hover:text-electric transition-colors break-all">
                    {contact.value}
                  </span>
                </div>
              </a>
            );
          })}

        </div>
      </div>
    </section>
  );
};
