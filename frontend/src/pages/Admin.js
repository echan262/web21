import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Admin = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('projects');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form state for new project
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Arduino',
    description: '',
    tags: '',
    github: '',
    image: ''
  });

  // Form state for new article
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Tutorial',
    excerpt: '',
    tags: '',
    readTime: '',
    image: ''
  });

  const handleSaveProject = () => {
    // Mock save - will be connected to backend later
    toast({
      title: 'Success',
      description: 'Project saved successfully! (Mock data - Backend integration pending)'
    });
    setShowAddForm(false);
    setNewProject({
      title: '',
      category: 'Arduino',
      description: '',
      tags: '',
      github: '',
      image: ''
    });
  };

  const handleSaveArticle = () => {
    // Mock save - will be connected to backend later
    toast({
      title: 'Success',
      description: 'Article saved successfully! (Mock data - Backend integration pending)'
    });
    setShowAddForm(false);
    setNewArticle({
      title: '',
      category: 'Tutorial',
      excerpt: '',
      tags: '',
      readTime: '',
      image: ''
    });
  };

  return (
    <div className="relative min-h-screen pt-24">
      <div className="grid-background"></div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <span className="label-text text-[#00FFD1] mb-4 block">ADMIN PANEL</span>
          <h1 className="section-title mb-6">Content Management</h1>
          <p className="text-xl text-[rgba(229,229,229,0.7)]">
            Manage your projects and articles. Add, edit, or remove content.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-[rgba(229,229,229,0.15)]">
          <button
            onClick={() => {
              setActiveTab('projects');
              setShowAddForm(false);
            }}
            className={`px-6 py-3 font-['JetBrains_Mono'] text-sm uppercase transition-all ${
              activeTab === 'projects'
                ? 'text-[#00FFD1] border-b-2 border-[#00FFD1]'
                : 'text-[rgba(229,229,229,0.7)] hover:text-[#E5E5E5]'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => {
              setActiveTab('articles');
              setShowAddForm(false);
            }}
            className={`px-6 py-3 font-['JetBrains_Mono'] text-sm uppercase transition-all ${
              activeTab === 'articles'
                ? 'text-[#00FFD1] border-b-2 border-[#00FFD1]'
                : 'text-[rgba(229,229,229,0.7)] hover:text-[#E5E5E5]'
            }`}
          >
            Articles
          </button>
        </div>

        {/* Add New Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-accent inline-flex items-center gap-2"
          >
            <Plus size={16} /> Add New {activeTab === 'projects' ? 'Project' : 'Article'}
          </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">
              Add New {activeTab === 'projects' ? 'Project' : 'Article'}
            </h2>

            {activeTab === 'projects' ? (
              <div className="space-y-4">
                <div>
                  <label className="label-text block mb-2">Title</label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="Enter project title"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Category</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                  >
                    <option value="Arduino">Arduino</option>
                    <option value="ESP32">ESP32</option>
                    <option value="Raspberry Pi">Raspberry Pi</option>
                  </select>
                </div>

                <div>
                  <label className="label-text block mb-2">Description</label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none h-32"
                    placeholder="Enter project description"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={newProject.tags}
                    onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="Arduino, Sensors, IoT"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">GitHub URL</label>
                  <input
                    type="url"
                    value={newProject.github}
                    onChange={(e) => setNewProject({ ...newProject, github: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="https://github.com/username/repo"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Image URL</label>
                  <input
                    type="url"
                    value={newProject.image}
                    onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <button
                  onClick={handleSaveProject}
                  className="btn-accent inline-flex items-center gap-2"
                >
                  <Save size={16} /> Save Project
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="label-text block mb-2">Title</label>
                  <input
                    type="text"
                    value={newArticle.title}
                    onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="Enter article title"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Category</label>
                  <select
                    value={newArticle.category}
                    onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                  >
                    <option value="Tutorial">Tutorial</option>
                    <option value="Technical">Technical</option>
                    <option value="Guide">Guide</option>
                  </select>
                </div>

                <div>
                  <label className="label-text block mb-2">Excerpt</label>
                  <textarea
                    value={newArticle.excerpt}
                    onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none h-32"
                    placeholder="Enter article excerpt"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={newArticle.tags}
                    onChange={(e) => setNewArticle({ ...newArticle, tags: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="Tutorial, Beginner, Arduino"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Read Time</label>
                  <input
                    type="text"
                    value={newArticle.readTime}
                    onChange={(e) => setNewArticle({ ...newArticle, readTime: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="5 min"
                  />
                </div>

                <div>
                  <label className="label-text block mb-2">Image URL</label>
                  <input
                    type="url"
                    value={newArticle.image}
                    onChange={(e) => setNewArticle({ ...newArticle, image: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-[rgba(229,229,229,0.15)] px-4 py-3 text-[#E5E5E5] focus:border-[#00FFD1] focus:outline-none"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <button
                  onClick={handleSaveArticle}
                  className="btn-accent inline-flex items-center gap-2"
                >
                  <Save size={16} /> Save Article
                </button>
              </div>
            )}
          </div>
        )}

        {/* Content List */}
        <div className="bg-[#141414] border border-[rgba(229,229,229,0.15)] p-8">
          <h2 className="text-2xl font-bold mb-6">
            Existing {activeTab === 'projects' ? 'Projects' : 'Articles'}
          </h2>
          <p className="text-[rgba(229,229,229,0.7)] mb-6">
            Current {activeTab} are loaded from mock data. After backend integration, you'll be able
            to edit and delete items here.
          </p>

          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] transition-all"
              >
                <div>
                  <h3 className="font-bold mb-1">
                    Sample {activeTab === 'projects' ? 'Project' : 'Article'} {item}
                  </h3>
                  <p className="text-sm text-[rgba(229,229,229,0.5)] font-['JetBrains_Mono']">
                    Backend integration pending
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-[rgba(229,229,229,0.15)] hover:border-[#00FFD1] hover:text-[#00FFD1] transition-all">
                    <Edit2 size={16} />
                  </button>
                  <button className="p-2 border border-[rgba(229,229,229,0.15)] hover:border-red-500 hover:text-red-500 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;