import React from 'react';
import { 
  FileDown, 
  Mail, 
  MapPin, 
  Phone, 
  CreditCard,
  Shield,
  Layers,
  ArrowRight
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-32 overflow-hidden border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Core Positioning */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] sm:text-xs font-medium mb-6 max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Mobile Engineering Roles</span>
            </div>

            {/* Developer Name */}
            <h1 className="text-[clamp(1.875rem,4.5vw,3.75rem)] font-bold tracking-tight text-white leading-[1.1]">
              {PERSONAL_INFO.fullName}
            </h1>

            {/* Role & Core Focus */}
            <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-4 text-sm sm:text-base font-medium">
              <span className="text-emerald-400 font-semibold text-base sm:text-lg">
                {PERSONAL_INFO.headline}
              </span>
              <span className="text-slate-300 px-2.5 py-0.5 rounded bg-[#111624] border border-white/[0.07] text-xs sm:text-sm">
                Flutter &amp; Android (Kotlin)
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-400 text-xs sm:text-sm">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Positioning Statement */}
            <p className="mt-6 text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.summary}
            </p>

            {/* Technical Specialization Strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div key={i} className="p-3.5 rounded-lg bg-[#111624] border border-white/[0.07]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white mt-1">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-sm transition-all shadow-sm shadow-emerald-500/20 active:scale-95"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#111624] hover:bg-[#151c2e] text-slate-200 hover:text-white font-medium text-sm border border-white/[0.1] transition-all active:scale-95"
              >
                <FileDown className="w-4 h-4 text-emerald-400" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

            {/* Direct Channels Bar */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center justify-between sm:justify-start gap-4 w-full">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Direct Links:</span>
              <div className="flex items-center gap-2 sm:gap-2.5">
                <a
                  href={PERSONAL_INFO.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#111624] hover:bg-[#161e31] text-slate-300 hover:text-white border border-white/[0.08] transition-colors"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn: kshreeram9"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.gitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#111624] hover:bg-[#161e31] text-slate-300 hover:text-white border border-white/[0.08] transition-colors"
                  aria-label="GitHub Profile"
                  title="GitHub: kshreeram813"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#111624] hover:bg-[#161e31] text-slate-300 hover:text-white border border-white/[0.08] transition-colors"
                  aria-label="Direct Email"
                  title={`Email: ${PERSONAL_INFO.email}`}
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${PERSONAL_INFO.phoneRaw}`}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#111624] hover:bg-[#161e31] text-slate-300 hover:text-white border border-white/[0.08] transition-colors"
                  aria-label="Direct Phone"
                  title={`Call: ${PERSONAL_INFO.phone}`}
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Portrait Dossier */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[320px] sm:max-w-sm rounded-2xl bg-[#111624] border border-white/[0.08] p-3 shadow-xl shadow-black/40">
              
              {/* Portrait Frame */}
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-[#0c101a] border border-white/[0.05]">
                <picture>
                  <source srcSet={PERSONAL_INFO.portraitPath} type="image/webp" />
                  <img
                    src={PERSONAL_INFO.portraitFallback}
                    alt={PERSONAL_INFO.fullName}
                    className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                    loading="eager"
                    width="800"
                    height="1066"
                  />
                </picture>
                
                {/* Subtle dark gradient overlay at base */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/60 to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <div className="text-sm font-semibold text-white">
                    {PERSONAL_INFO.fullName}
                  </div>
                  <div className="text-xs text-emerald-400 font-mono">
                    Software Engineer (Mobile)
                  </div>
                </div>
              </div>

              {/* Integrated Engineering Highlights Panel (Clean & Responsive) */}
              <div className="mt-3 pt-3 border-t border-white/[0.06] flex flex-col gap-2">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <div className="w-6 h-6 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <CreditCard className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>POS Hardware:</strong> Nexgo & PAX SDKs (Tap, Chip, Swipe)</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <div className="w-6 h-6 rounded bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Security:</strong> JWE Encryption & Certificate Auth</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <div className="w-6 h-6 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Platforms:</strong> Native Kotlin (XML) & Flutter</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
