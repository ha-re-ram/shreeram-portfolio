import React from 'react';
import { ArrowUp, Smartphone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#070a12] py-12 text-slate-400 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Identity & Copyright */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-sm text-slate-200">
                {PERSONAL_INFO.fullName}
              </p>
              <p className="text-slate-400">
                &copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
              </p>
            </div>
          </div>

          {/* Core statement */}
          <div className="text-center md:text-left text-slate-400 max-w-md">
            Mobile Application Developer specializing in Flutter and native Kotlin architectures, hardware POS payment SDKs, and secure financial workflows.
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111624] hover:bg-[#161e31] text-slate-300 hover:text-white border border-white/[0.08] transition-all text-xs font-medium focus-visible:ring-2 focus-visible:ring-emerald-500"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
          </button>

        </div>
      </div>
    </footer>
  );
};
