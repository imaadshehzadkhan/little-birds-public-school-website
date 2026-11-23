"use client";
import { useState, useEffect } from "react";
import { Bell, Calendar, ChevronRight, AlertCircle, Megaphone } from "lucide-react";
import Link from "next/link";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type Announcement = {
  id: number;
  title: string;
  is_urgent: number;
  created_at: string;
};

export default function Notices() {
  const [notices, setNotices] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/announcements.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Only show the latest 5 on the homepage
          setNotices(data.data.slice(0, 5));
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="notices" className="py-20 bg-slate-50">
      <div className="container-max px-6 lg:px-16">

        {/* Header — centered, section-start style */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-school-blue bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-5">
            Notice Board
          </span>
          <h2 className="text-[38px] md:text-[52px] font-display font-black text-school-darkblue leading-tight mb-4">
            Latest <span className="text-school-blue">Announcements</span>
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto mb-6">
            Stay updated with the latest news, events, and important notices from Little Buds Public School.
          </p>
          <div className="flex justify-center">
            <Link href="/events/announcements" className="text-sm font-semibold text-school-blue border border-school-blue/30 hover:bg-school-blue hover:text-white px-5 py-2 rounded-xl transition-all duration-200 flex items-center gap-1">
              View All Notices <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* Clean notice list */}
        <div className="space-y-3">
          {loading ? (
             <div className="text-center py-10 text-slate-400">Loading announcements...</div>
          ) : notices.length === 0 ? (
             <div className="text-center py-10 text-slate-400">No recent announcements.</div>
          ) : notices.map((notice) => (
              <Link
                href="/events/announcements"
                key={notice.id}
                className={`bg-white border ${notice.is_urgent === 1 ? 'border-red-200 shadow-sm shadow-red-50' : 'border-slate-100'} rounded-xl px-5 py-4 flex items-center gap-4 hover:border-blue-300 transition-all duration-200 cursor-pointer group`}
              >
                {/* Coloured dot */}
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${notice.is_urgent === 1 ? 'bg-red-500' : 'bg-school-blue'}`} />

                {/* Title */}
                <p className="flex-1 text-slate-700 font-medium text-[14px] leading-snug truncate group-hover:text-school-blue transition-colors">
                  {notice.title}
                </p>

                {/* Urgent */}
                {notice.is_urgent === 1 && (
                  <span className="hidden md:flex items-center gap-1 text-[11px] text-red-600 bg-red-50 px-2 py-0.5 rounded-full font-bold flex-shrink-0 border border-red-100">
                    <AlertCircle size={12} /> Urgent
                  </span>
                )}

                {/* Date */}
                <span className="text-[12px] text-slate-400 flex items-center gap-1 flex-shrink-0 ml-2">
                  <Calendar size={11} /> 
                  {new Date(notice.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
                </span>

                <ChevronRight size={14} className="text-slate-300 flex-shrink-0 group-hover:translate-x-1 transition-transform group-hover:text-school-blue" />
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}
