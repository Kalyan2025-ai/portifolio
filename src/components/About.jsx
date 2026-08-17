import React from 'react';
import { 
  GraduationCap, 
  Lightbulb, 
  Target, 
  Layers, 
  Sparkles, 
  CheckCircle,
  Database,
  LineChart,
  BrainCircuit
} from 'lucide-react';
import { profileData } from '../data/profile';

export const About = () => {
  const { about } = profileData;

  const pillarIcons = [
    <BrainCircuit className="w-5 h-5 text-indigo-400" key="brain" />,
    <LineChart className="w-5 h-5 text-purple-400" key="chart" />,
    <Database className="w-5 h-5 text-sky-400" key="database" />
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Bridging <span className="gradient-text">Data Intelligence</span> with Software Engineering
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            A glimpse into my background, analytical mindset, and career aspirations.
          </p>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {about.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl text-center relative overflow-hidden group border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p className="text-3xl sm:text-4xl font-extrabold text-indigo-400 dark:text-indigo-400 light:text-indigo-600 mb-1 group-hover:scale-105 transition-transform duration-200">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-slate-400 dark:text-slate-400 light:text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Detailed Narrative */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Background Card */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 dark:text-white light:text-slate-900">
                  Computer Science Academic Background
                </h3>
              </div>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed">
                {about.background}
              </p>
            </div>

            {/* Focus & Technologies Card */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 dark:text-white light:text-slate-900">
                  Data Analytics & Software Focus
                </h3>
              </div>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed">
                {about.focus}
              </p>
            </div>

            {/* Career Goal Card */}
            <div className="glass-card p-6 sm:p-7 rounded-2xl space-y-4 bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-purple-950/40 dark:from-indigo-950/40 dark:via-slate-900/60 dark:to-purple-950/40 light:from-indigo-50/70 light:via-white light:to-purple-50/70 border border-indigo-500/30">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 dark:text-white light:text-slate-900">
                  Career Objective
                </h3>
              </div>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed">
                {about.careerGoal}
              </p>
            </div>

          </div>

          {/* Right Column: Core Value Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-200 dark:text-slate-200 light:text-slate-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              What I Bring to the Table
            </h3>

            {about.highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-card p-5 sm:p-6 rounded-2xl space-y-2.5 hover:border-indigo-500/40 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-100">
                    {pillarIcons[idx % pillarIcons.length]}
                  </div>
                  <h4 className="font-semibold text-slate-100 dark:text-white light:text-slate-900 text-base">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed pl-1">
                  {item.description}
                </p>
              </div>
            ))}

            {/* Quick Summary Pill Box */}
            <div className="p-5 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-dashed border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400 light:text-slate-600">
                Key Strengths for Recruiters:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Complex SQL Queries",
                  "ETL & Data Cleaning",
                  "Interactive Dashboards",
                  "Python Automation",
                  "RESTful API Development",
                  "Strong Communication"
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-100 text-indigo-300 dark:text-indigo-300 light:text-indigo-800 border border-indigo-500/20"
                  >
                    <CheckCircle className="w-3 h-3 text-indigo-400" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
