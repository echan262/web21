import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Code, Zap } from 'lucide-react';
import { projects, articles, stats } from '../mock';

const Home = () => {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 2);
  const latestArticles = articles.slice(0, 3);

  return (
    <div className="relative min-h-screen">
      {/* Grid Background */}
      <div className="grid-background"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <span className="label-text text-[#00FFD1] animate-glow">WELCOME TO</span>
          </div>
          <h1 className="hero-title mb-8">
            ROBOTICS<br />
            <span className="text-[#00FFD1]">PROJECTS</span>
          </h1>
          <p className="text-xl md:text-2xl text-[rgba(229,229,229,0.7)] max-w-2xl mb-12 leading-relaxed">
            Exploring Arduino, ESP32, and Raspberry Pi through hands-on projects,
            technical tutorials, and in-depth articles about robotics and embedded systems.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="btn-accent">
              View Projects
            </Link>
            <Link to="/blog" className="btn-primary">
              Read Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 px-6 border-y border-[rgba(229,229,229,0.15)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <div className="text-5xl md:text-6xl font-bold text-[#00FFD1] mb-2 font-['Space_Grotesk']">
                {stats.totalProjects}+
              </div>
              <div className="label-text">Completed Projects</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-5xl md:text-6xl font-bold text-[#38FF62] mb-2 font-['Space_Grotesk']">
                {stats.totalArticles}+
              </div>
              <div className="label-text">Technical Articles</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-5xl md:text-6xl font-bold text-[#E5E5E5] mb-2 font-['Space_Grotesk']">
                {stats.yearsExperience}+
              </div>
              <div className="label-text">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="label-text text-[#00FFD1] mb-4 block">FEATURED WORK</span>
            <h2 className="section-title mb-6">Latest Projects</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="project-card group"
              >
                <div className="aspect-video overflow-hidden bg-[#141414]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="label-text text-[#00FFD1] mb-3">{project.category}</div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-[#00FFD1] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[rgba(229,229,229,0.7)] mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 border border-[rgba(229,229,229,0.15)] text-xs font-['JetBrains_Mono'] text-[rgba(229,229,229,0.7)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-20 px-6 bg-[#141414] border-y border-[rgba(229,229,229,0.15)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border border-[rgba(229,229,229,0.15)] p-8 hover:border-[#00FFD1] transition-all">
              <Cpu size={40} className="text-[#00FFD1] mb-6" />
              <h3 className="text-xl font-bold mb-3">Hardware Projects</h3>
              <p className="text-[rgba(229,229,229,0.7)] leading-relaxed">
                Arduino, ESP32, and Raspberry Pi projects with detailed schematics and documentation.
              </p>
            </div>
            <div className="border border-[rgba(229,229,229,0.15)] p-8 hover:border-[#00FFD1] transition-all">
              <Code size={40} className="text-[#38FF62] mb-6" />
              <h3 className="text-xl font-bold mb-3">Code & Tutorials</h3>
              <p className="text-[rgba(229,229,229,0.7)] leading-relaxed">
                Step-by-step guides with complete source code and explanations for beginners.
              </p>
            </div>
            <div className="border border-[rgba(229,229,229,0.15)] p-8 hover:border-[#00FFD1] transition-all">
              <Zap size={40} className="text-[#E5E5E5] mb-6" />
              <h3 className="text-xl font-bold mb-3">Technical Articles</h3>
              <p className="text-[rgba(229,229,229,0.7)] leading-relaxed">
                In-depth technical articles covering algorithms, protocols, and best practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="label-text text-[#00FFD1] mb-4 block">KNOWLEDGE BASE</span>
            <h2 className="section-title mb-6">Latest Articles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {latestArticles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.id}`}
                className="project-card group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#141414]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="label-text text-[#00FFD1]">{article.category}</span>
                    <span className="text-xs text-[rgba(229,229,229,0.5)] font-['JetBrains_Mono']">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 group-hover:text-[#00FFD1] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-[rgba(229,229,229,0.7)] text-sm leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link to="/blog" className="btn-primary inline-flex items-center gap-2">
              View All Articles <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;