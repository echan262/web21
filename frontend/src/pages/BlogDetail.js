import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';
import { articles } from '../mock';

const BlogDetail = () => {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="relative min-h-screen pt-24 px-6">
        <div className="max-w-4xl mx-auto text-center py-20">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <Link to="/blog" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-24">
      <div className="grid-background"></div>

      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[rgba(229,229,229,0.7)] hover:text-[#00FFD1] transition-colors mb-8 font-['JetBrains_Mono'] text-sm uppercase"
        >
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-8">
          <span className="label-text text-[#00FFD1] mb-4 block">{article.category}</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{article.title}</h1>

          {/* Meta */}
          <div className="flex flex-wrap gap-6 text-[rgba(229,229,229,0.7)]">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span className="font-['JetBrains_Mono'] text-sm">{article.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span className="font-['JetBrains_Mono'] text-sm">{article.readTime} read</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="aspect-video overflow-hidden bg-[#141414] mb-12 border border-[rgba(229,229,229,0.15)]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tags */}
        <div className="mb-12 pb-12 border-b border-[rgba(229,229,229,0.15)]">
          <div className="flex items-center gap-2 mb-4">
            <Tag size={18} className="text-[#00FFD1]" />
            <span className="label-text">Tags</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-[#141414] border border-[rgba(229,229,229,0.15)] text-sm font-['JetBrains_Mono']"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="text-[rgba(229,229,229,0.7)] leading-relaxed space-y-6">
            <p className="text-lg">{article.excerpt}</p>

            <h2 className="text-2xl font-bold text-[#E5E5E5] mt-8 mb-4">Introduction</h2>
            <p>
              In this comprehensive guide, we'll explore the fundamental concepts and practical
              applications discussed in this article. Whether you're a beginner or an experienced
              maker, this tutorial will provide valuable insights.
            </p>

            <h2 className="text-2xl font-bold text-[#E5E5E5] mt-8 mb-4">Getting Started</h2>
            <p>
              Before diving into the implementation, make sure you have all the necessary components
              and tools ready. This includes your microcontroller board, sensors, jumper wires, and
              a computer with the appropriate IDE installed.
            </p>

            <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-6 my-8">
              <h3 className="text-lg font-bold text-[#00FFD1] mb-3">Key Takeaway</h3>
              <p className="text-[rgba(229,229,229,0.7)]">
                Understanding these core concepts will help you build more reliable and efficient
                robotics projects. Take time to experiment and test each component individually.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-[#E5E5E5] mt-8 mb-4">Implementation Details</h2>
            <p>
              The implementation process involves several steps, from circuit design to code
              optimization. Each step is crucial for the overall success of your project.
            </p>

            <h2 className="text-2xl font-bold text-[#E5E5E5] mt-8 mb-4">Conclusion</h2>
            <p>
              This article covered the essential aspects of the topic. Continue experimenting,
              learning, and building. The robotics community is always ready to help with your
              questions and share knowledge.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-[rgba(229,229,229,0.15)] pt-12 mt-12">
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/blog" className="btn-primary">
              Back to All Articles
            </Link>
            <Link to="/projects" className="btn-accent">
              View Related Projects
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;