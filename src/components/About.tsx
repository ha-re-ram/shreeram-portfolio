import React from 'react';
import { Smartphone, Layers, CreditCard, Lock, FileDown, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const competencies = [
    {
      icon: <Smartphone className="w-5 h-5 text-emerald-400" />,
      title: "Native Android & Kotlin",
      subtitle: "Architecture & Concurrency",
      description: "Engineering robust native Android applications using Kotlin and Java with XML UI design. Specialized in MVVM clean architecture, Room DB persistence, Kotlin Coroutines for asynchronous performance, and WorkManager background task pipelines."
    },
    {
      icon: <Layers className="w-5 h-5 text-teal-400" />,
      title: "Cross-Platform Flutter",
      subtitle: "State Management & Production UI",
      description: "Architecting cross-platform mobile solutions using Flutter and Dart. Implementing predictable state architectures with BLoC and Cubit, fluid multiplatform UI rendering, and managing production releases on the Google Play Store."
    },
    {
      icon: <CreditCard className="w-5 h-5 text-emerald-400" />,
      title: "POS & Payment Integrations",
      subtitle: "Hardware SDKs & Checkout",
      description: "Direct production experience integrating Nexgo and PAX hardware payment terminal SDKs supporting Tap (Contactless NFC), Insert (EMV Chip), Swipe (Magnetic Stripe), Scan-to-Pay QR code scanners, and Google Pay integrations."
    },
    {
      icon: <Lock className="w-5 h-5 text-teal-400" />,
      title: "Security & Cryptography",
      subtitle: "Enterprise Data Protection",
      description: "Implementing financial-grade mobile security protocols including JSON Web Encryption (JWE) encryption/decryption, certificate-based mutual authentication, and AES encrypted local storage for sensitive banking payloads."
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#0c101c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Professional Profile
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Engineering Background & Specialization
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {PERSONAL_INFO.summary}
          </p>
        </div>

        {/* 4 Architectural Competencies Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {competencies.map((comp, idx) => (
            <div
              key={idx}
              className="panel-card p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center shrink-0">
                    {comp.icon}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                      {comp.title}
                    </h3>
                    <div className="text-xs font-mono text-emerald-400">
                      {comp.subtitle}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {comp.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Production experience across enterprise banking & retail POS</span>
              </div>
            </div>
          ))}
        </div>

        {/* Executive Summary Bar */}
        <div className="mt-10 p-5 sm:p-6 rounded-xl bg-[#111624] border border-white/[0.08] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-white">Full Lifecycle Mobile Delivery</h4>
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
              Proven track record delivering client-facing applications from concept, XML/Flutter UI design, and REST/WebSocket backend integration through to hardware POS testing, build signing, and Google Play Store publication.
            </p>
          </div>
          <a
            href={PERSONAL_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#161f33] hover:bg-[#1c2742] text-slate-200 hover:text-white text-xs font-semibold border border-white/[0.08] transition-colors"
          >
            <FileDown className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download Resume PDF</span>
          </a>
        </div>

      </div>
    </section>
  );
};
