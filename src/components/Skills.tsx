import React, { useState } from 'react';
import { 
  Code2, 
  Smartphone, 
  Activity, 
  Network, 
  Database, 
  ShieldCheck, 
  Wrench, 
  Bug 
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case 'Languages':
        return <Code2 className="w-4 h-4 text-emerald-400" />;
      case 'Mobile Development':
        return <Smartphone className="w-4 h-4 text-emerald-400" />;
      case 'State Management':
        return <Activity className="w-4 h-4 text-teal-400" />;
      case 'Networking & Integrations':
        return <Network className="w-4 h-4 text-emerald-400" />;
      case 'Database & Storage':
        return <Database className="w-4 h-4 text-teal-400" />;
      case 'Security & Encryption':
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      case 'Tools & Environments':
        return <Wrench className="w-4 h-4 text-teal-400" />;
      case 'Testing & Monitoring':
        return <Bug className="w-4 h-4 text-emerald-400" />;
      default:
        return <Code2 className="w-4 h-4 text-emerald-400" />;
    }
  };

  const filteredCategories = activeFilter === 'all'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter((c) => c.name.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Technical Stack
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Core Technical Skills
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Technologies, frameworks, security protocols, and testing tools applied across 3+ years of production mobile engineering, card payment terminal integrations, and Google Play Store releases.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-emerald-400 text-slate-950 font-semibold shadow-sm'
                : 'bg-[#111624] text-slate-300 hover:text-white border border-white/[0.08]'
            }`}
          >
            All Skills ({SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0)})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActiveFilter(cat.name)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeFilter === cat.name
                  ? 'bg-emerald-400 text-slate-950 font-semibold shadow-sm'
                  : 'bg-[#111624] text-slate-300 hover:text-white border border-white/[0.08]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCategories.map((category) => (
            <div
              key={category.name}
              className="panel-card p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/[0.06] mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#161e31] border border-white/[0.08] flex items-center justify-center shrink-0">
                    {getCategoryIcon(category.name)}
                  </div>
                  <h3 className="text-sm font-semibold text-white tracking-tight">
                    {category.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tech-chip"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.04] text-[11px] font-mono text-slate-400">
                {category.skills.length} verified technologies
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
