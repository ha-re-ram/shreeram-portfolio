import React from 'react';
import { Landmark, Wallet, Terminal, Ticket, Bot, Building2 } from 'lucide-react';
import { PROFESSIONAL_WORK } from '../data/portfolioData';

export const ProfessionalWork: React.FC = () => {
  const getWorkIcon = (id: string) => {
    switch (id) {
      case 'omnibank-app':
        return <Landmark className="w-5 h-5 text-teal-400" />;
      case 'omni-wallet':
        return <Wallet className="w-5 h-5 text-emerald-400" />;
      case 'omnimerchant-pos':
        return <Terminal className="w-5 h-5 text-teal-400" />;
      case 'paddlesport-booking':
        return <Ticket className="w-5 h-5 text-emerald-400" />;
      case 'chit-chat-ai':
        return <Bot className="w-5 h-5 text-teal-400" />;
      default:
        return <Building2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="professional-work" className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#0c101c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Enterprise Solutions
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Professional Work
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Enterprise mobile applications and commercial solutions engineered as part of product engineering teams at OmniPayments Software and Telestratum Networks.
          </p>
        </div>

        {/* Commercial Work Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROFESSIONAL_WORK.map((item) => (
            <div
              key={item.id}
              className="panel-card p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                {/* Header: Icon & Employer Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center shrink-0">
                    {getWorkIcon(item.id)}
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-300 px-2.5 py-1 rounded bg-[#161e31] border border-white/[0.08]">
                    Company Project
                  </span>
                </div>

                <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-medium">
                  {item.company}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-1.5">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs font-medium text-slate-400 leading-relaxed">
                  {item.summary}
                </p>

                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {/* Scope Highlights */}
                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                    Scope of Work:
                  </h4>
                  <ul className="space-y-1.5">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                        <span className="text-emerald-400 font-bold shrink-0">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Footer */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="tech-chip text-[11px]"
                  >
                    {tech}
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
