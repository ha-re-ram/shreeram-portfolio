import React, { useState, useRef, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Copy, 
  Check, 
  ExternalLink, 
  ArrowRight
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export const Contact: React.FC = () => {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (text: string, type: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedType(type);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedType(null), 2500);
    } catch {
      // Clipboard API unavailable; user can select text directly
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#0c101c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Screen-reader live announcement for copy state */}
        <div className="sr-only" aria-live="polite">
          {copiedType === 'email' && 'Email address copied to clipboard.'}
          {copiedType === 'phone' && 'Phone number copied to clipboard.'}
        </div>

        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Initiate Contact
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Interested in discussing mobile application engineering opportunities, technical advisory, or POS payment integrations? Reach out directly through any of the channels below.
          </p>
        </div>

        {/* Primary Contact Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          
          {/* Email Card */}
          <div className="panel-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center text-emerald-400 mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium">Email</div>
              <p className="mt-1 text-sm sm:text-base font-bold text-white break-all">{PERSONAL_INFO.email}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition-colors"
              >
                <span>Compose</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md bg-[#161e31] hover:bg-[#1c2742] text-slate-300 hover:text-white border border-white/[0.08] text-xs transition-colors"
                title={copiedType === 'email' ? 'Copied email' : 'Copy email address'}
                aria-label={copiedType === 'email' ? 'Email copied' : 'Copy email address'}
              >
                {copiedType === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Phone Card */}
          <div className="panel-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center text-emerald-400 mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium">Direct Call / WhatsApp</div>
              <p className="mt-1 text-sm sm:text-base font-bold text-white">{PERSONAL_INFO.phone}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-2">
              <a
                href={`tel:${PERSONAL_INFO.phoneRaw}`}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition-colors"
              >
                <span>Call Now</span>
                <Phone className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md bg-[#161e31] hover:bg-[#1c2742] text-slate-300 hover:text-white border border-white/[0.08] text-xs transition-colors"
                title={copiedType === 'phone' ? 'Copied phone number' : 'Copy phone number'}
                aria-label={copiedType === 'phone' ? 'Phone number copied' : 'Copy phone number'}
              >
                {copiedType === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="panel-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center text-emerald-400 mb-4">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium">LinkedIn</div>
              <p className="mt-1 text-sm sm:text-base font-bold text-white">/{PERSONAL_INFO.linkedInHandle}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06]">
              <a
                href={PERSONAL_INFO.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-[#161e31] hover:bg-[#1c2742] text-slate-200 hover:text-white text-xs font-semibold border border-white/[0.08] transition-colors"
              >
                <span>Connect on LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="panel-card p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center text-emerald-400 mb-4">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium">GitHub</div>
              <p className="mt-1 text-sm sm:text-base font-bold text-white">/{PERSONAL_INFO.gitHubHandle}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06]">
              <a
                href={PERSONAL_INFO.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-[#161e31] hover:bg-[#1c2742] text-slate-200 hover:text-white text-xs font-semibold border border-white/[0.08] transition-colors"
              >
                <span>View Repositories</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Location & Time Zone Status Bar */}
        <div className="mt-10 pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Based in <strong>Mumbai, Maharashtra, India</strong> (Open to local & remote engagements)</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Time Zone: <strong>IST (UTC +5:30)</strong></span>
          </div>
        </div>

      </div>
    </section>
  );
};
