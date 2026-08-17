import React, { useState, useMemo } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Search, 
  Layers, 
  Sparkles, 
  Info, 
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/projects';
import { ProjectModal } from './ProjectModal';

export const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Dynamically derive filter list from projects plus standard tags
  const filterOptions = useMemo(() => {
    const techSet = new Set();
    projectsData.forEach(p => {
      if (p.category) techSet.add(p.category);
      if (p.technologies) p.technologies.forEach(t => techSet.add(t));
    });
    
    const prioritized = ['All', 'Data Analytics', 'Python', 'SQL', 'Power BI', 'FastAPI', 'React', 'Java', 'Backend', 'Full Stack'];
    const rest = Array.from(techSet).filter(t => !prioritized.includes(t));
    return [...prioritized.filter(t => t === 'All' || techSet.has(t) || projectsData.some(p => p.category === t)), ...rest];
  }, []);

  // Filter projects based on selected filter and search term
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesFilter =
        selectedFilter === 'All' ||
        project.category === selectedFilter ||
        project.technologies.some(
          (t) => t.toLowerCase() === selectedFilter.toLowerCase()
        );

      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesFilter && matchesSearch;
    });
  }, [selectedFilter, searchQuery]);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/50 dark:bg-indigo-950/50 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 dark:text-white light:text-slate-900 tracking-tight">
            Featured <span className="gradient-text">Projects & Analytics</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-sm sm:text-base">
            Real-world end-to-end data analytics pipelines, automated predictive models, and software architectures.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {filterOptions.slice(0, 8).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  selectedFilter === filter
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                    : 'bg-slate-900/80 dark:bg-slate-900/80 light:bg-white text-slate-400 dark:text-slate-400 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:text-white dark:hover:text-white light:hover:text-black hover:border-slate-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by tech or name..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-200 dark:text-slate-200 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 group hover:border-indigo-500/50"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-600/90 text-white shadow-sm backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/90 text-slate-950 shadow-sm">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-3.5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 dark:text-white light:text-slate-900 group-hover:text-indigo-400 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-indigo-400 dark:text-indigo-400 light:text-indigo-600 font-mono mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features Bullet Snippet */}
                  {project.keyFeatures && project.keyFeatures.length > 0 && (
                    <div className="pt-1 space-y-1">
                      <p className="text-[11px] font-mono uppercase text-slate-400 font-semibold">
                        Highlights:
                      </p>
                      <ul className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 space-y-1">
                        {project.keyFeatures.slice(0, 2).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-indigo-400 mt-0.5">•</span>
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technology Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-800 text-slate-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Buttons */}
              <div className="p-5 sm:p-6 pt-0 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 mt-2 flex items-center justify-between">
                
                {/* View Details Modal Trigger */}
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 dark:text-indigo-400 dark:hover:text-indigo-300 light:text-indigo-600 light:hover:text-indigo-700 transition-colors cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                {/* External GitHub & Demo Links */}
                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source code on GitHub"
                      className="p-2 rounded-lg bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-400 hover:text-white dark:hover:text-white light:hover:text-black transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View live demo"
                      className="p-2 rounded-lg bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-slate-400 hover:text-indigo-400 dark:hover:text-indigo-400 light:hover:text-indigo-600 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 glass-card rounded-2xl">
            <FolderGit2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No projects found matching current criteria.</p>
            <button
              onClick={() => { setSelectedFilter('All'); setSearchQuery(''); }}
              className="mt-3 px-4 py-1.5 text-xs text-indigo-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

      </div>

      {/* Project Details Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
};
