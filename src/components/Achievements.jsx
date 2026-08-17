import React from 'react';
import { 
  Trophy, 
  ExternalLink, 
  Calendar, 
  Sparkles, 
  Medal, 
  Code, 
  Flame 
} from 'lucide-react';
import { achievementsData } from '../data/achievements';

export const Achievements = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Honors & Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Key <span className="gradient-text">Achievements & Competitions</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Recognitions in hackathons, competitive algorithm solving, and departmental excellence.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {achievementsData.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-indigo-500/40 relative overflow-hidden group"
            >
              <div className="space-y-3.5">
                
                {/* Header Strip */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-950/80 dark:bg-indigo-950/80 light:bg-indigo-100 text-indigo-400 dark:text-indigo-300 light:text-indigo-800 border border-indigo-500/30">
                    {item.badge}
                  </span>
                </div>

                {/* Title & Organization */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-100 dark:text-white light:text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-indigo-400 dark:text-indigo-400 light:text-indigo-600 mt-1">
                    <span>{item.organization}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 font-mono">{item.date}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed">
                  {item.description}
                </p>

              </div>

              {/* Optional Link / Proof */}
              {item.link && (
                <div className="mt-4 pt-3 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 dark:text-indigo-400 dark:hover:text-indigo-300 light:text-indigo-600 light:hover:text-indigo-700 transition-colors"
                  >
                    <span>View Project / Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
