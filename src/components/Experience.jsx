import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2 
} from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Work & <span className="gradient-text">Internship Experience</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Hands-on professional roles applying data analysis pipelines, SQL optimizations, and software engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-800 dark:bg-slate-800 light:bg-slate-300 -translate-x-1/2"></div>

          <div className="space-y-12">
            {experienceData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-indigo-600 border-4 border-slate-950 dark:border-slate-950 light:border-white shadow-lg flex items-center justify-center text-white z-10">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>

                  {/* Card Content */}
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-8 w-full">
                    <div className="glass-card p-6 sm:p-7 rounded-2xl space-y-4 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-indigo-500/40 transition-all duration-200">
                      
                      {/* Top Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 pb-3">
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-950/80 dark:bg-indigo-950/80 light:bg-indigo-100 text-indigo-400 dark:text-indigo-300 light:text-indigo-800 border border-indigo-500/30">
                          {item.type || 'Internship'}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{item.duration}</span>
                        </div>
                      </div>

                      {/* Role & Company */}
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 dark:text-white light:text-slate-900">
                          {item.role}
                        </h3>
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-indigo-400 dark:text-indigo-400 light:text-indigo-600 font-medium mt-0.5">
                          <span>{item.company}</span>
                          <span className="text-slate-600">•</span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <MapPin className="w-3 h-3" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      {/* Summary */}
                      <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Key Responsibilities */}
                      {item.responsibilities && (
                        <ul className="space-y-2 pt-1">
                          {item.responsibilities.map((resp, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech Stack Chips */}
                      {item.technologies && (
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
                          {item.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
