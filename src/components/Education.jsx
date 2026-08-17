import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  Sparkles, 
  BookOpen, 
  CheckCircle2 
} from 'lucide-react';
import { educationData } from '../data/education';

export const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Formal technical foundation in Computer Science, Data Structures, Relational Databases, and Engineering.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-indigo-500/40 relative overflow-hidden group"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700">
                    <Calendar className="w-3 h-3 text-indigo-400" />
                    <span>{edu.duration}</span>
                  </div>
                </div>

                {/* Degree & College */}
                <div>
                  <h3 className="text-lg font-bold text-slate-100 dark:text-white light:text-slate-900 leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-indigo-400 dark:text-indigo-400 light:text-indigo-600 mt-1">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                    <span>{edu.university}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                {edu.highlights && (
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                      Key Highlights & Coursework:
                    </p>
                    <ul className="space-y-1.5">
                      {edu.highlights.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* CGPA / Score Footer Strip */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  Academic Performance:
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-950/60 dark:bg-emerald-950/60 light:bg-emerald-50 border border-emerald-500/30 text-emerald-400 dark:text-emerald-300 light:text-emerald-700 text-xs font-bold font-mono">
                  <Award className="w-3.5 h-3.5" />
                  <span>CGPA / Score: {edu.cgpa}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
