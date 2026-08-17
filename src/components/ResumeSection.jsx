import React from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Layers, 
  Award,
  CheckCircle2
} from 'lucide-react';
import { profileData } from '../data/profile';
import { skillsData } from '../data/skills';
import { experienceData } from '../data/experience';
import { educationData } from '../data/education';

export const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 relative bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Resume & <span className="gradient-text">Professional Summary</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            An executive one-page snapshot for hiring managers and technical recruiters.
          </p>
        </div>

        {/* Resume Preview Sheet Card */}
        <div className="max-w-4xl mx-auto glass-card rounded-2xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-300 p-6 sm:p-10 shadow-2xl relative">
          
          {/* Top Header Strip with Action Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-6 mb-8">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-slate-100 dark:text-white light:text-slate-900">
                {profileData.name}
              </h3>
              <p className="text-sm font-semibold text-indigo-400 dark:text-indigo-400 light:text-indigo-600">
                {profileData.role}
              </p>
              <p className="text-xs text-slate-400 font-mono">
                {profileData.location} • {profileData.email}
              </p>
            </div>

            {/* Prominent Download Button */}
            <div className="flex items-center gap-3">
              <a
                href={profileData.resume.downloadUrl}
                download={profileData.resume.fileName}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Resume</span>
              </a>
            </div>
          </div>

          {/* Structured Resume Content */}
          <div className="space-y-8 text-left">
            
            {/* Professional Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Professional Summary
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
                {profileData.about.background} {profileData.about.focus}
              </p>
            </div>

            {/* Core Competencies Matrix */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Core Competencies & Technologies
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <span className="font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800">Data & BI: </span>
                  <span className="text-slate-400 dark:text-slate-400 light:text-slate-600">SQL, Python, Pandas, NumPy, Power BI, Excel, ETL, PostgreSQL, MySQL</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <span className="font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800">Software & Web: </span>
                  <span className="text-slate-400 dark:text-slate-400 light:text-slate-600">FastAPI, Flask, Java (Spring Boot), React.js, Tailwind CSS, REST APIs, Git, AWS</span>
                </div>
              </div>
            </div>

            {/* Experience Summary */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                Work Experience Snapshot
              </h4>
              <div className="space-y-3">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-indigo-500/40 pl-3.5 space-y-1">
                    <div className="flex justify-between items-start text-xs sm:text-sm">
                      <span className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">{exp.role} — {exp.company}</span>
                      <span className="text-slate-400 font-mono text-xs">{exp.duration}</span>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Summary */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                Education Snapshot
              </h4>
              <div className="space-y-3">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-purple-500/40 pl-3.5 space-y-1">
                    <div className="flex justify-between items-start text-xs sm:text-sm">
                      <span className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">{edu.degree}</span>
                      <span className="text-slate-400 font-mono text-xs">{edu.duration}</span>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
                      {edu.institution} | CGPA: <span className="font-semibold text-emerald-400">{edu.cgpa}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Callout Banner */}
          <div className="mt-8 pt-6 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400 text-center sm:text-left">
              Need a customized ATS-tailored resume copy for your specific job opening?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
            >
              <span>Get in touch directly</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
