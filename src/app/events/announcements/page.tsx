"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Megaphone, AlertCircle, Clock, ChevronRight } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type Announcement = {
  id: number;
  title: string;
  content: string;
  is_urgent: number;
  expires_at: string | null;
  created_at: string;
};

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/announcements.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setAnnouncements(data.data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Latest Announcements
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Important updates, circulars, and notifications from the school administration.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Content */}
      <section className="container-max px-6 max-w-4xl mx-auto">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-blue"></div>
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center bg-white rounded-2xl p-12 border border-slate-200">
            <Megaphone className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-700">No Active Announcements</h3>
            <p className="text-slate-500 mt-2">There are currently no new announcements to display.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {announcements.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-white rounded-2xl p-6 md:p-8 shadow-sm border-l-4 ${
                  item.is_urgent === 1 ? "border-red-500" : "border-school-blue"
                } relative overflow-hidden group`}
              >
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
                  {item.is_urgent === 1 ? (
                    <AlertCircle size={120} />
                  ) : (
                    <Megaphone size={120} />
                  )}
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    {item.is_urgent === 1 && (
                      <span className="bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
                        <AlertCircle size={14} /> Urgent
                      </span>
                    )}
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <Clock size={14} />
                      {new Date(item.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4">
                    {item.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                    {item.content}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-sm font-semibold text-school-blue cursor-pointer group/link w-max">
                    Read Full Circular <ChevronRight size={16} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}
