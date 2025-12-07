import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, Calendar, Tag } from 'lucide-react';
import { projects } from '../mock';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="relative min-h-screen pt-24 px-6">
        <div className="max-w-4xl mx-auto text-center py-20">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-24">
      <div className="grid-background"></div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-[rgba(229,229,229,0.7)] hover:text-[#00FFD1] transition-colors mb-8 font-['JetBrains_Mono'] text-sm uppercase"
        >
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-8">
          <span className="label-text text-[#00FFD1] mb-4 block">{project.category}</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{project.title}</h1>
          <p className="text-xl text-[rgba(229,229,229,0.7)] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Meta Info */}
        <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-[rgba(229,229,229,0.15)]">
          <div className="flex items-center gap-2 text-[rgba(229,229,229,0.7)]">
            <Calendar size={18} />
            <span className="font-['JetBrains_Mono'] text-sm">{project.date}</span>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[rgba(229,229,229,0.7)] hover:text-[#00FFD1] transition-colors"
          >
            <Github size={18} />
            <span className="font-['JetBrains_Mono'] text-sm">View on GitHub</span>
          </a>
        </div>

        {/* Featured Image */}
        <div className="aspect-video overflow-hidden bg-[#141414] mb-12 border border-[rgba(229,229,229,0.15)]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Tags */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Tag size={18} className="text-[#00FFD1]" />
            <span className="label-text">Technologies Used</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-[#141414] border border-[rgba(229,229,229,0.15)] text-sm font-['JetBrains_Mono']"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Code Snippet */}
        {project.codeSnippet && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Code Snippet</h2>
            <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-6 overflow-x-auto">
              <pre className="text-sm font-['JetBrains_Mono'] text-[#00FFD1]">
                <code>{project.codeSnippet}</code>
              </pre>
            </div>
          </div>
        )}

        {/* Project Details */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Project Overview</h2>
          <div className="space-y-6 text-[rgba(229,229,229,0.7)] leading-relaxed">
            <p>
              This project demonstrates the practical application of {project.category} technology
              in robotics and embedded systems. The implementation focuses on reliability,
              efficiency, and real-world usability.
            </p>
            <p>
              Key features include sensor integration, motor control algorithms, and wireless
              communication protocols. The project is fully documented with schematics, parts
              list, and step-by-step assembly instructions.
            </p>
          </div>
        </div>

        {/* Components Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Components Used</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-6">
              <h3 className="font-bold mb-2 text-[#00FFD1]">Microcontroller</h3>
              <p className="text-[rgba(229,229,229,0.7)] text-sm">{project.category} Board</p>
            </div>
            <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-6">
              <h3 className="font-bold mb-2 text-[#00FFD1]">Sensors</h3>
              <p className="text-[rgba(229,229,229,0.7)] text-sm">Various sensors as per tags</p>
            </div>
            <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-6">
              <h3 className="font-bold mb-2 text-[#00FFD1]">Power Supply</h3>
              <p className="text-[rgba(229,229,229,0.7)] text-sm">Battery pack or USB power</p>
            </div>
            <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-6">
              <h3 className="font-bold mb-2 text-[#00FFD1]">Additional</h3>
              <p className="text-[rgba(229,229,229,0.7)] text-sm">Wires, breadboard, resistors</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-[rgba(229,229,229,0.15)] pt-12">
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex items-center justify-center gap-2"
            >
              <Github size={16} /> View Source Code
            </a>
            <Link to="/projects" className="btn-primary">
              Back to All Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;