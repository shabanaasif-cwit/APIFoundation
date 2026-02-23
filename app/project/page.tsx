'use client'; // Required for state

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Folder, MoreVertical, ExternalLink, X, Trash2,SquarePen } from 'lucide-react';

const projects = [
  { id: 1, name: 'Customer Portal API', status: 'Active', endpoints: 12, lastUpdated: '2h ago' },
  { id: 2, name: 'Mobile App Backend', status: 'In Progress', endpoints: 8, lastUpdated: '5h ago' },
  { id: 3, name: 'Internal Auth Service', status: 'Completed', endpoints: 4, lastUpdated: '1d ago' },
];

export default function ProjectsPage() {
  // --- NEW LOGIC START ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectName, setProjectName] = useState('');

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating project:", projectName);
    // Logic for DB goes here
    setIsModalOpen(false);
    setProjectName('');
  };
  // --- NEW LOGIC END ---

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header Section */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
            <p className="text-slate-600">Manage and monitor your API infrastructures.</p>
          </div>
          {/* Added onClick to your button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-sm cursor-pointer"
          >
            <Plus size={18} />
            New Project
          </button>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-blue-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <Folder size={24} />
                </div>
                <div className="flex w-full justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  {/* Edit Icon */}
                  <button className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer">
                    <SquarePen size={24} />
                  </button>
                  {/* Delete Icon */}
                  <button className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer">
                    <Trash2 size={24} />
                  </button>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreVertical size={20} />
                </button>
              </div>

              <Link href={`/dashboard/projects/${project.id}`} className="block">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {project.name}
                </h3>
              </Link>

              <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <span className="font-medium text-slate-700">{project.endpoints}</span> Endpoints
                </div>
                <div className="h-1 w-1 rounded-full bg-slate-300" />
                <div>Updated {project.lastUpdated}</div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium 
                  ${project.status === 'Active' ? 'bg-green-100 text-green-700' : 
                    project.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 
                    'bg-slate-100 text-slate-700'}`}>
                  {project.status}
                </span>
                
                <Link 
                  href={`/dashboard/projects/${project.id}`} 
                  className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  View Details <ExternalLink size={12} />
                </Link>
              </div>
            </div>
          ))}
          
          {/* Added onClick to your dashed button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-6 text-slate-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all cursor-pointer"
          >
            <Plus className="mb-2 opacity-50" size={32} />
            <span className="text-sm font-medium">Create another project</span>
          </button>
        </div>
      </div>

      {/* --- ADDED MODAL COMPONENT --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Create New Project</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">Project Name</label>
                <input
                  required
                  autoFocus
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. My Awesome API"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              
              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-md"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="rounded-md bg-blue-600 px-6 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-md"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
