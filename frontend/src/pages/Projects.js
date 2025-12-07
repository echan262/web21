import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Filter } from 'lucide-react';
import { projects, categories } from '../mock';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="relative min-h-screen pt-24">
      <div className="grid-background"></div>

      {/* Header */}
      <section className="relative py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <span className="label-text text-[#00FFD1] mb-4 block">PORTFOLIO</span>
          <h1 className="section-title mb-6">All Projects</h1>
          <p className="text-xl text-[rgba(229,229,229,0.7)] max-w-3xl">
            A collection of robotics projects featuring Arduino, ESP32, and Raspberry Pi.
            Each project includes source code, schematics, and detailed documentation.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="relative px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden btn-primary inline-flex items-center gap-2"
            >
              <Filter size={16} /> Filters
            </button>
          </div>

          {/* Category Filters */}
          <div
            className={`${
              showFilters ? 'flex' : 'hidden'
            } md:flex flex-wrap gap-3`}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 border transition-all font-['JetBrains_Mono'] text-sm uppercase ${
                  selectedCategory === cat.id
                    ? 'bg-[#00FFD1] text-[#0A0A0A] border-[#00FFD1]'
                    : 'bg-transparent text-[#E5E5E5] border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] hover:text-[#00FFD1]'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card group">
                {/* Image */}
                <div className="aspect-video overflow-hidden bg-[#141414] relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[rgba(229,229,229,0.15)] text-xs font-['JetBrains_Mono'] text-[#00FFD1]">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#00FFD1] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[rgba(229,229,229,0.7)] text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 border border-[rgba(229,229,229,0.15)] text-xs font-['JetBrains_Mono'] text-[rgba(229,229,229,0.7)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-[rgba(229,229,229,0.15)]">
                    <Link
                      to={`/projects/${project.id}`}
                      className="flex-1 text-center py-2 border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] hover:text-[#00FFD1] transition-all text-sm font-['JetBrains_Mono'] uppercase"
                    >
                      View Details
                    </Link>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] hover:bg-[rgba(0,255,209,0.1)] transition-all"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[rgba(229,229,229,0.5)] text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Projects;