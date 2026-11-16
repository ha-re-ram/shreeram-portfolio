import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';

export const EducationAndCertifications: React.FC = () => {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          
          {/* Education Column */}
          <div className="lg:col-span-7">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
              Academic Background
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Education
            </h2>

            <div className="mt-8 space-y-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="panel-card p-6 sm:p-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-white/[0.06]">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-300">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 bg-[#161e31] px-3 py-1.5 rounded-md border border-white/[0.06] shrink-0 self-start">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{edu.location}</span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/[0.06] text-xs text-slate-400 flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Rigorous engineering core covering digital electronics, communications, microprocessors, and computational logic.</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
              Verified Credentials
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Certifications
            </h2>

            <div className="mt-8 space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="panel-card p-5 sm:p-6 flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center text-emerald-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold text-white tracking-tight truncate">
                      {cert.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                      <span>Issued by</span>
                      <span className="font-mono text-[11px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="p-4 rounded-xl bg-[#111624] border border-white/[0.06] text-xs text-slate-400 leading-relaxed">
                Continuous professional upskilling covering Android system internals, reactive Flutter state architecture, and asynchronous coroutines.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
