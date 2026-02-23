'use client';

import { useState } from 'react';
import { Plus, X, Layout, AlignLeft, Activity } from 'lucide-react';
import { createProjectAction } from '../action/project';

export default function CreateProjectModal({ variant }: { variant: 'header' | 'card' }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  
  // State for multiple fields
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Active'
  });

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setIsPending(true);
    // Note: Ensure createProjectAction is updated to accept description/status if needed
    const result = await createProjectAction(formData.title, formData.description); 
    setIsPending(false);

    if (result.success) {
      setIsModalOpen(false);
      setFormData({ title: '', description: '', status: 'Active' });
    } else {
      alert(result.error || "Failed to create project");
    }
  };

  return (
    <>
      {/* Trigger Buttons */}
      {variant === 'header' ? (
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-md cursor-pointer"
        >
          <Plus size={18} /> New Project
        </button>
      ) : (
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 p-8 text-slate-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/30 transition-all cursor-pointer group"
        >
          <div className="mb-3 rounded-full bg-slate-100 p-3 group-hover:bg-blue-100 transition-colors">
            <Plus size={28} className="opacity-70" />
          </div>
          <span className="font-semibold text-sm">Create another project</span>
        </button>
      )}

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-0 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50/50">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Project Settings</h2>
                <p className="text-sm text-slate-500">Define the core details of your new API infrastructure.</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="rounded-lg p-2 hover:bg-slate-200 transition-colors cursor-pointer">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateProject} className="p-6 space-y-5">
              
              {/* Title Field */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <Layout size={16} className="text-blue-500" /> Project Title
                </label>
                <input
                  required
                  autoFocus
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Production Gateway"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                />
              </div>

              {/* Status Selector */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <Activity size={16} className="text-amber-500" /> Initial Status
                </label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 outline-none transition-all appearance-none bg-white"
                >
                  <option value="Active">Active (Live Monitoring)</option>
                  <option value="In Progress">In Progress (Development)</option>
                  <option value="Completed">Completed (Archived)</option>
                </select>
              </div>

              {/* Description Field */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <AlignLeft size={16} className="text-slate-400" /> Description (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="What is the purpose of this project?"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none"
                />
              </div>
              
              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isPending}
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? 'Saving...' : 'Deploy Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}