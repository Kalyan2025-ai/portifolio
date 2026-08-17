import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  Database, 
  BarChart3, 
  Terminal, 
  Sparkles,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileData } from '../data/profile';

export const Hero = () => {
  const [typedRoleIndex, setTypedRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = profileData.rolesTyped || [
    "Data Analyst",
    "Python Developer",
    "SQL Specialist",
    "Power BI Specialist"
  ];

  useEffect(() => {
    const currentRole = roles[typedRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setTypedRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, typedRoleIndex, roles]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ambient-glow-1 pointer-events-none rounded-full blur-3xl opacity-60"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] ambient-glow-2 pointer-events-none rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] ambient-glow-3 pointer-events-none rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 dark:bg-indigo-950/60 light:bg-indigo-50 border border-indigo-500/30 text-indigo-400 dark:text-indigo-300 light:text-indigo-700 text-xs font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Open to Roles: Data Analyst & Software Engineer</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-mono text-indigo-400 dark:text-indigo-400 light:text-indigo-600 font-semibold tracking-wide">
                {profileData.heroTitle}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 dark:text-white light:text-slate-900 tracking-tight leading-tight">
                {profileData.name}
              </h1>
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-300 dark:text-slate-300 light:text-slate-700">
                  <span className="gradient-text">{displayedText}</span>
                  <span className="animate-pulse text-indigo-500 font-mono">|</span>
                </h2>
              </div>
            </div>

            {/* Tagline / Introduction */}
            <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {profileData.shortBio}
            </p>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400 light:text-slate-600 mr-1">
                Core Stack:
              </span>
              {['Python', 'SQL', 'Power BI', 'FastAPI', 'PostgreSQL', 'React'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-200 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={profileData.resume.downloadUrl}
                download={profileData.resume.fileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-indigo-500 text-slate-200 dark:text-slate-200 light:text-slate-800 font-semibold text-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shadow-sm"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Download Resume</span>
              </a>

              {/* Social Link Quick Buttons */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-black hover:border-indigo-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white dark:hover:text-white light:hover:text-black hover:border-indigo-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Element: Interactive Data & Analytics Card Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Glowing Backdrop Frame */}
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition duration-1000 animate-tilt"></div>
              
              {/* Main Code & KPI Dashboard Mock Card */}
              <div className="relative rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-2xl p-5 space-y-4 backdrop-blur-xl">
                
                {/* Header Window Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 dark:text-slate-400 light:text-slate-500">
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    <span>analytics_pipeline.py</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
                    ONLINE
                  </span>
                </div>

                {/* Simulated Code Block */}
                <div className="bg-slate-950/90 dark:bg-slate-950/90 light:bg-slate-900 rounded-xl p-3.5 font-mono text-xs text-slate-300 space-y-1">
                  <p className="text-slate-500"># Query, ETL & Predict</p>
                  <p><span className="text-purple-400">import</span> pandas <span className="text-purple-400">as</span> pd</p>
                  <p><span className="text-purple-400">import</span> sqlalchemy <span className="text-purple-400">as</span> db</p>
                  <p className="pt-1"><span className="text-indigo-400">query</span> = <span className="text-emerald-400">"SELECT * FROM sales_kpi"</span></p>
                  <p><span className="text-indigo-400">df</span> = pd.read_sql(query, engine)</p>
                  <p><span className="text-sky-400">insights</span> = analyze_trends(df)</p>
                  <p className="text-emerald-400 font-semibold pt-1">
                    &gt; Accuracy: 98.4% | Rows: 500k+
                  </p>
                </div>

                {/* Live Metrics Grid */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="p-3 rounded-xl bg-slate-950/50 dark:bg-slate-950/50 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-mono text-slate-400">SQL Queries</p>
                      <p className="text-sm font-bold text-slate-100 dark:text-white light:text-slate-900">Sub-Second</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/50 dark:bg-slate-950/50 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-mono text-slate-400">BI Dashboards</p>
                      <p className="text-sm font-bold text-slate-100 dark:text-white light:text-slate-900">Automated</p>
                    </div>
                  </div>
                </div>

                {/* Floating Achievement Callout */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/80 to-purple-950/80 dark:from-indigo-950/80 dark:to-purple-950/80 light:from-indigo-50 light:to-purple-50 border border-indigo-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-medium text-slate-200 dark:text-slate-200 light:text-slate-800">
                      Decision-Ready Analytics
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-400 font-semibold">100% Data-Driven</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
