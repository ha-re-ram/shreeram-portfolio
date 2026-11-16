import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Building2 } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#0c101c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Career History
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            3+ years of professional mobile engineering across enterprise financial systems, merchant POS terminals, real-time sync protocols, and production Play Store releases.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="mt-14 relative">
          
          {/* Vertical Editorial Rail (desktop) */}
          <div className="hidden lg:block absolute left-4 top-4 bottom-4 w-px bg-slate-800" />

          <div className="space-y-10 sm:space-y-12">
            {WORK_EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="relative lg:pl-12 group"
              >
                {/* Timeline Node Icon (desktop) */}
                <div className="hidden lg:flex absolute left-4 -translate-x-1/2 top-7 w-6 h-6 rounded-full bg-[#0a0e17] border-2 border-emerald-400 items-center justify-center text-emerald-400 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>

                {/* Experience Card */}
                <div className="panel-card p-6 sm:p-8">
                  
                  {/* Card Header: Role, Company, Period, Badge */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.06]">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {exp.role}
                        </h3>
                        {exp.badge && (
                          <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            {exp.badge}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-center gap-3 text-sm text-slate-300 font-medium flex-wrap">
                        <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                          <Building2 className="w-4 h-4 shrink-0" />
                          {exp.company}
                        </span>
                        <span className="text-slate-600 hidden sm:inline">•</span>
                        <span className="flex items-center gap-1 text-slate-400 text-xs sm:text-sm">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-300 bg-[#161e31] px-3 py-1.5 rounded-md border border-white/[0.06] shrink-0 self-start">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities & Achievements */}
                  <div className="mt-6">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
                      Core Responsibilities & Technical Impact:
                    </h4>
                    <ul className="space-y-3">
                      {exp.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Chips */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-slate-400 mr-1">Stack:</span>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="tech-chip text-[11px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
