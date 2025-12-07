import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { articles } from '../mock';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const articleCategories = ['all', 'Tutorial', 'Technical', 'Guide'];

  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="relative min-h-screen pt-24">
      <div className="grid-background"></div>

      {/* Header */}
      <section className="relative py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <span className="label-text text-[#00FFD1] mb-4 block">KNOWLEDGE BASE</span>
          <h1 className="section-title mb-6">Blog & Articles</h1>
          <p className="text-xl text-[rgba(229,229,229,0.7)] max-w-3xl">
            Technical tutorials, guides, and in-depth articles about robotics, Arduino programming,
            and embedded systems development.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3">
            {articleCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 border transition-all font-['JetBrains_Mono'] text-sm uppercase ${
                  selectedCategory === cat
                    ? 'bg-[#00FFD1] text-[#0A0A0A] border-[#00FFD1]'
                    : 'bg-transparent text-[#E5E5E5] border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] hover:text-[#00FFD1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles List */}
      <section className="relative px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-8">
            {filteredArticles.map((article, index) => (
              <Link
                key={article.id}
                to={`/blog/${article.id}`}
                className="block"
              >
                <article className="project-card group">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Image */}
                    <div className="aspect-[4/3] md:aspect-auto overflow-hidden bg-[#141414]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="md:col-span-2 p-6 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="label-text text-[#00FFD1]">{article.category}</span>
                        <span className="text-[rgba(229,229,229,0.5)] text-sm font-['JetBrains_Mono']">
                          {article.date}
                        </span>
                        <div className="flex items-center gap-1 text-[rgba(229,229,229,0.5)]">
                          <Clock size={14} />
                          <span className="text-sm font-['JetBrains_Mono']">{article.readTime}</span>
                        </div>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-[#00FFD1] transition-colors">
                        {article.title}
                      </h2>

                      <p className="text-[rgba(229,229,229,0.7)] mb-4 leading-relaxed">
                        {article.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {article.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 border border-[rgba(229,229,229,0.15)] text-xs font-['JetBrains_Mono'] text-[rgba(229,229,229,0.7)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-2 text-[#00FFD1] font-['JetBrains_Mono'] text-sm group-hover:gap-4 transition-all">
                        Read Article <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[rgba(229,229,229,0.5)] text-lg">
                No articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;