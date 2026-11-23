"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type SchoolEvent = {
  id: number;
  title: string;
  description: string;
  event_date: string;
  event_time: string;
  location: string;
  image_url: string | null;
};

export default function SchoolEventsPage() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/events.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEvents(data.data);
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
          School Events
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Stay updated with the latest happenings, cultural programs, and sports events at LBPS.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Content */}
      <section className="container-max px-6">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-pulse">
                <div className="h-48 bg-slate-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-slate-200 rounded w-3/4 mb-4"></div>
                  <div className="space-y-3 mb-4">
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                  </div>
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 rounded w-4/5 mt-2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center bg-white rounded-2xl p-12 border border-slate-200">
            <Calendar className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-700">No Upcoming Events</h3>
            <p className="text-slate-500 mt-2">Check back later for new event schedules.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((ev, idx) => (
              <motion.div 
                key={ev.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
              >
                {/* Image */}
                <div className="relative h-48 bg-slate-100 overflow-hidden flex items-center justify-center">
                  {ev.image_url ? (
                    <img 
                      src={API_BASE + ev.image_url} 
                      alt={ev.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <ImageIcon size={48} className="text-slate-300" />
                  )}
                  {/* Date Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow-sm text-center">
                    <div className="text-school-blue font-bold text-xl leading-none">
                      {new Date(ev.event_date).toLocaleDateString('en-US', { day: '2-digit' })}
                    </div>
                    <div className="text-slate-600 text-[10px] font-bold uppercase mt-1">
                      {new Date(ev.event_date).toLocaleDateString('en-US', { month: 'short' })}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-school-blue transition-colors">{ev.title}</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-sm text-slate-600">
                      <Clock size={16} className="text-school-blue shrink-0 mt-0.5" />
                      <span>{ev.event_time || 'Time TBD'}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-600">
                      <MapPin size={16} className="text-school-blue shrink-0 mt-0.5" />
                      <span>{ev.location || 'Location TBD'}</span>
                    </div>
                  </div>

                  <p className="text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4 mt-auto">
                    {ev.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}
