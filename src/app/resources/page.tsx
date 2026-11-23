"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Download, BookOpen, ClipboardList, Search } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type Resource = {
  id: number;
  title: string;
  description: string;
  file_url: string;
  file_type: string;
  resource_type: string;
  class_level: string;
  subject: string;
  created_at: string;
};

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/api/resources.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setResources(data.data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const tabs = [
    { id: "all", label: "All Resources", icon: FileText },
    { id: "syllabus", label: "Syllabus", icon: BookOpen },
    { id: "assignment", label: "Assignments", icon: ClipboardList },
    { id: "study_material", label: "Study Material", icon: BookOpen },
    { id: "download", label: "General Downloads", icon: Download },
  ];

  const filteredResources = resources.filter(res => {
    const matchesTab = activeTab === "all" || res.resource_type === activeTab;
    const matchesSearch = res.title.toLowerCase().includes(search.toLowerCase()) || 
                          (res.subject && res.subject.toLowerCase().includes(search.toLowerCase())) ||
                          (res.class_level && res.class_level.toLowerCase().includes(search.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Student Resources
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Download syllabus copies, assignments, and essential study materials.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Content */}
      <section className="container-max px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
          
          {/* Tabs and Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-200 p-4 gap-4">
            
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive 
                        ? "bg-school-blue text-white shadow-sm" 
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon size={16} /> {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72 flex-shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by title, subject, or class..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue transition-all"
              />
            </div>
          </div>

          {/* List */}
          <div className="p-6">
            {loading ? (
               <div className="flex justify-center items-center py-20">
                 <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-school-blue"></div>
               </div>
            ) : filteredResources.length === 0 ? (
              <div className="text-center py-20">
                <FileText className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-700">No Resources Found</h3>
                <p className="text-slate-500 mt-2">Try adjusting your search or switching tabs.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence>
                  {filteredResources.map((res, idx) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      key={res.id}
                      className="group flex flex-col p-5 rounded-xl border border-slate-200 hover:border-school-blue/30 hover:shadow-md transition-all bg-slate-50 hover:bg-white"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="bg-blue-100 text-school-blue p-2.5 rounded-lg flex-shrink-0">
                          {res.resource_type === 'syllabus' ? <BookOpen size={24} /> :
                           res.resource_type === 'assignment' ? <ClipboardList size={24} /> :
                           <FileText size={24} />}
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                            {res.file_type}
                          </span>
                          <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded">
                            {res.class_level || 'All Classes'}
                          </span>
                        </div>
                      </div>
                      
                      <h4 className="font-bold text-slate-800 text-base mb-1 line-clamp-2">{res.title}</h4>
                      {res.subject && (
                        <p className="text-school-blue text-sm font-semibold mb-2">{res.subject}</p>
                      )}
                      {res.description && (
                        <p className="text-slate-500 text-xs line-clamp-2 mb-4 flex-grow">{res.description}</p>
                      )}
                      
                      <a 
                        href={API_BASE + res.file_url} 
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto flex items-center justify-center gap-2 w-full py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 group-hover:bg-school-blue group-hover:text-white group-hover:border-school-blue transition-colors"
                      >
                        <Download size={16} /> Download File
                      </a>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
          
        </div>
      </section>
    </main>
  );
}
