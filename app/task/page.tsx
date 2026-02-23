"use client";
import { useState, useEffect } from "react";
import { Folder, Plus, Loader2, CheckCircle2 } from "lucide-react";

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]); // To store projects for selection
  const [title, setTitle] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Fetch existing tasks and projects on load
  useEffect(() => {
    const loadData = async () => {
      try {
        const [tasksRes, projectsRes] = await Promise.all([
          fetch("/api/tasks"),
          fetch("/api/projects") // You'll need an endpoint that returns your projects
        ]);
        
        const tasksData = await tasksRes.json();
        const projectsData = await projectsRes.json();
        
        setTasks(tasksData);
        setProjects(projectsData);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !selectedProjectId) {
      alert("Please provide a title and select a project");
      return;
    }

    setIsSubmitting(true);
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        title: title.trim(), 
        projectId: selectedProjectId, 
        status: "OPEN" 
      }),
    });

    if (res.ok) {
      const newTask = await res.json();
      setTasks([newTask, ...tasks]); // Update UI instantly (added to top)
      setTitle("");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto min-h-screen bg-slate-50">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Task Management</h1>
        <p className="text-slate-500">Assign new tasks to your API infrastructure projects.</p>
      </div>
      
      {/* Modification: Improved Form with Project Selection */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Task Title</label>
              <input 
                required
                className="w-full border border-slate-300 p-2.5 rounded-lg text-black focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Assign to Project</label>
              <select 
                required
                className="w-full border border-slate-300 p-2.5 rounded-lg text-black bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
              >
                <option value="">Select a project...</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.title || p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            disabled={isSubmitting}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-2.5 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-md shadow-blue-200"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
            Add New Task
          </button>
        </form>
      </div>

      {/* List Section with improved styling */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <CheckCircle2 className="text-green-500" size={20} />
          Your Tasks ({tasks.length})
        </h2>
        
        {loading ? (
          <div className="flex justify-center py-10"><Loader2 className="animate-spin text-blue-500" /></div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-xl border border-dashed text-slate-400">
            No tasks found. Create one above to get started.
          </div>
        ) : (
          <div className="grid gap-3">
            {tasks.map((task: any) => (
              <div key={task.id} className="p-4 bg-white rounded-lg flex items-center justify-between border border-slate-200 hover:border-blue-300 transition-colors shadow-sm">
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">{task.title}</span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                    <Folder size={12} />
                    <span>{task.project?.title || "Unknown Project"}</span>
                  </div>
                </div>
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100 uppercase tracking-wider">
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

