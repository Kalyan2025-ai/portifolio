import React, { useState } from 'react';
import { 
  Database, 
  Layers, 
  Cpu, 
  BarChart3, 
  FileSpreadsheet, 
  Workflow, 
  Search, 
  Code2, 
  Coffee, 
  FileCode, 
  Component, 
  Server, 
  Zap, 
  Box, 
  Globe, 
  Palette, 
  ServerCrash, 
  LayoutGrid, 
  GitBranch, 
  Terminal, 
  BookOpen, 
  Send, 
  Cloud, 
  Container, 
  Repeat,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { skillsData } from '../data/skills';

// Map icon strings to Lucide & custom components
const iconMap = {
  Database,
  Layers,
  Cpu,
  BarChart3,
  FileSpreadsheet,
  Workflow,
  Search,
  Code2,
  Coffee,
  FileCode,
  Component,
  Server,
  Zap,
  Box,
  Globe,
  Palette,
  ServerCrash,
  LayoutGrid,
  GitBranch,
  Github: GithubIcon,
  Terminal,
  BookOpen,
  Send,
  Cloud,
  Container,
  Repeat
};

export const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...skillsData.map((cat) => cat.category)];

  const getLevelBadgeColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'advanced':
        return 'bg-emerald-950/60 text-emerald-300 dark:text-emerald-300 light:text-emerald-700 border-emerald-500/30';
      case 'proficient':
        return 'bg-indigo-950/60 text-indigo-300 dark:text-indigo-300 light:text-indigo-700 border-indigo-500/30';
      case 'familiar':
      case 'working knowledge':
        return 'bg-amber-950/60 text-amber-300 dark:text-amber-300 light:text-amber-700 border-amber-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  const filteredCategories = skillsData
    .filter((cat) => selectedCategory === 'All' || cat.category === selectedCategory)
    .map((cat) => {
      const matchingSkills = cat.skills.filter((skill) =>
        skill.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, skills: matchingSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Categorized technical stack spanning analytical querying, pipelines, and full-stack development.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                    : 'bg-slate-900/80 dark:bg-slate-900/80 light:bg-white text-slate-400 dark:text-slate-400 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:text-white dark:hover:text-white light:hover:text-black hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. SQL, Python)..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-200 dark:text-slate-200 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

        </div>

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((group) => (
            <div
              key={group.category}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 relative overflow-hidden group"
            >
              <div className="space-y-4">
                {/* Category Header */}
                <div className="border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 pb-3">
                  <h3 className="font-bold text-base text-slate-100 dark:text-white light:text-slate-900 group-hover:text-indigo-400 transition-colors">
                    {group.category}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500 mt-0.5">
                    {group.description}
                  </p>
                </div>

                {/* Skills Badges List */}
                <div className="grid grid-cols-1 gap-2.5">
                  {group.skills.map((skill) => {
                    const IconComponent = iconMap[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200 ${
                          skill.highlight
                            ? 'bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-50 border-indigo-500/30 hover:border-indigo-500/60'
                            : 'bg-slate-900/40 dark:bg-slate-900/40 light:bg-white border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`p-1.5 rounded-lg ${skill.highlight ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-100 text-slate-400'}`}>
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-200 dark:text-slate-200 light:text-slate-800">
                            {skill.name}
                          </span>
                        </div>

                        {skill.level && (
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-medium ${getLevelBadgeColor(skill.level)}`}>
                            {skill.level}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Count Pill */}
              <div className="mt-4 pt-3 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
                <span>{group.skills.length} skills listed</span>
                <span className="font-mono text-indigo-400/80">#Verified</span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-16 glass-card rounded-2xl">
            <p className="text-slate-400 text-sm">No skills found matching "{searchQuery}".</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-3 px-4 py-1.5 text-xs text-indigo-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
