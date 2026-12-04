import React from 'react';
import {
  FolderGit2,
  Check,
  QrCode,
  Calculator,
  Image as ImageIcon,
  Brain,
  Play,
  ExternalLink
} from 'lucide-react';
import { PERSONAL_PROJECTS } from '../data/portfolioData';

export const PersonalProjects: React.FC = () => {
  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'money-calc':
        return <Calculator className="w-5 h-5 text-emerald-400" />;
      case 'brain-trainer':
        return <Brain className="w-5 h-5 text-teal-400" />;
      case 'split-money':
        return <QrCode className="w-5 h-5 text-teal-400" />;
      case 'image-toolkit':
        return <ImageIcon className="w-5 h-5 text-emerald-400" />;
      default:
        return <FolderGit2 className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="personal-projects" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Independent Products
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Personal Projects
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Independent mobile applications architected and developed from end-to-end, solving real-world challenges across personal finance calculations, cognitive training, on-device media processing, and group expense sharing.
          </p>
        </div>

        {/* Projects Grid (2x2 balanced grid on md+) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PERSONAL_PROJECTS.map((project) => {
            const isPublished = Boolean(project.statusBadge);

            return (
              <div
                key={project.id}
                className={`panel-card flex flex-col justify-between overflow-hidden ${
                  isPublished ? 'border-emerald-500/30' : ''
                }`}
              >
                <div className="p-6 sm:p-7">

                  {/* Top Bar: Icon, Year, Status */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center shrink-0">
                      {getProjectIcon(project.id)}
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="font-mono text-xs text-slate-400 px-2.5 py-0.5 rounded bg-[#161e31] border border-white/[0.06]">
                        {project.year}
                      </span>
                      {project.statusBadge && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400 px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                          <Play className="w-2.5 h-2.5 fill-current" />
                          <span>{project.statusBadge}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-emerald-400/90 leading-relaxed">
                    {project.summary}
                  </p>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-3">
                      Key Technical Features:
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Technology & Action Footer */}
                <div className="p-6 sm:p-7 pt-0">
                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="tech-chip text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-400 text-emerald-400 hover:text-slate-950 font-semibold text-xs border border-emerald-500/30 transition-colors"
                      aria-label={`View ${project.title} on Google Play Store`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>View on Google Play</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
