import React from 'react';
import { 
  Award, 
  ExternalLink, 
  Calendar, 
  CheckCircle, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-20 relative bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Professional <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Industry-recognized credentials in Data Analytics, Power BI, SQL, Machine Learning, and Cloud Architecture.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 hover:border-indigo-500/40 relative overflow-hidden group"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Title & Issuer */}
                <div>
                  <h3 className="text-base font-bold text-slate-100 dark:text-white light:text-slate-900 group-hover:text-indigo-400 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-indigo-400 dark:text-indigo-400 light:text-indigo-600 mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{cert.issuer}</span>
                  </p>
                </div>

                {/* Credential ID */}
                {cert.credentialId && (
                  <p className="text-[11px] font-mono text-slate-400 bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-100 p-2 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-300">
                    ID: <span className="text-slate-300 dark:text-slate-300 light:text-slate-700">{cert.credentialId}</span>
                  </p>
                )}

                {/* Skills Covered */}
                {cert.skillsCovered && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skillsCovered.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Verify Certificate Link */}
              {cert.credentialUrl && (
                <div className="mt-5 pt-3 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 dark:text-indigo-400 dark:hover:text-indigo-300 light:text-indigo-600 light:hover:text-indigo-700 transition-colors"
                  >
                    <span>Verify Credential</span>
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
