"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Star, Medal } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type LeaderboardEntry = {
  id: number;
  student_name: string;
  class_level: string;
  section: string;
  details: string;
  image_url: string | null;
  is_student_of_month: number;
  month: number;
  year: number;
};

type LeaderboardData = {
  success: boolean;
  month: number;
  year: number;
  student_of_month: LeaderboardEntry | null;
  leaderboard: Record<string, LeaderboardEntry[]>;
};

const monthNames = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const classOrder = [
  '10th', '9th', '8th', '7th', '6th', '5th', '4th', '3rd', '2nd', '1st', 'UKG', 'LKG', 'Nursery'
];

export default function Leaderboard() {
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [month, setMonth] = useState<number>(() => {
    const d = new Date();
    return d.getMonth() === 0 ? 12 : d.getMonth();
  });
  const [year, setYear] = useState<number>(() => {
    const d = new Date();
    return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear();
  });

  useEffect(() => {
    async function fetchLeaderboard() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/api/leaderboard.php?month=${month}&year=${year}`);
        const json = await res.json();
        if (json.success) {
          setData(json);
        } else {
          setError("Failed to load leaderboard.");
        }
      } catch (err) {
        setError("Network error.");
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, [month, year]);

  return (
    <section
      id="leaderboard"
      className="relative w-full py-24 flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: "#f8faff",
        backgroundImage: `
          linear-gradient(to right, rgba(200, 215, 240, 0.4) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(200, 215, 240, 0.4) 1px, transparent 1px)
        `,
        backgroundSize: "24px 24px",
      }}
    >
      <div className="container-max px-6 relative z-10 flex flex-col items-center">
        
        {/* Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center px-6 py-2 rounded-full border border-blue-100 bg-white shadow-sm mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
          <span className="text-blue-600 font-semibold text-xs uppercase tracking-wide">
            Academic Excellence
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl text-center font-display font-black text-blue-600 tracking-wider uppercase flex flex-col sm:flex-row items-center gap-3 mb-4"
        >
          <span className="hidden sm:block w-2 h-2 rounded-full bg-blue-500" />
          Student Leader Board
          <span className="hidden sm:block w-2 h-2 rounded-full bg-blue-500" />
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-8 relative z-20"
        >
          <select 
            value={month} 
            onChange={e => setMonth(Number(e.target.value))}
            className="px-4 py-2.5 rounded-xl border border-blue-200 bg-white text-blue-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm cursor-pointer"
          >
            {monthNames.map((m, i) => i > 0 && <option key={i} value={i}>{m}</option>)}
          </select>
          <select 
            value={year} 
            onChange={e => setYear(Number(e.target.value))}
            className="px-4 py-2.5 rounded-xl border border-blue-200 bg-white text-blue-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm cursor-pointer"
          >
            {[...Array(5)].map((_, i) => {
              const y = new Date().getFullYear() - i;
              return <option key={y} value={y}>{y}</option>;
            })}
          </select>
        </motion.div>

        {/* Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-24 h-[3px] bg-blue-500 mb-16"
        />

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="w-12 h-12 rounded-full border-[1.5px] border-slate-200 border-t-blue-500 animate-spin mb-6" />
            <h3 className="text-slate-600 font-semibold text-[15px] mb-2">
              Loading student data...
            </h3>
            <p className="text-slate-400 text-[13px]">
              Please wait while we fetch the latest leaderboard
            </p>
          </motion.div>
        ) : error ? (
          <div className="text-red-500 font-semibold bg-red-50 px-6 py-3 rounded-lg">{error}</div>
        ) : data && (
          <div className="w-full max-w-5xl">
            
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {(() => {
                const allStudents: LeaderboardEntry[] = [];
                classOrder.forEach(cls => {
                  if (data.leaderboard[cls]) {
                    allStudents.push(...data.leaderboard[cls]);
                  }
                });

                if (allStudents.length === 0) {
                  return (
                    <div className="col-span-full text-center text-slate-500 py-16 bg-white rounded-3xl border border-slate-200">
                      No leaderboard data available for this month yet.
                    </div>
                  );
                }

                return allStudents.map(student => (
                  <motion.div 
                    key={student.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className={`bg-white rounded-3xl p-8 shadow-sm border hover:shadow-lg transition-all flex flex-col items-center text-center relative ${student.is_student_of_month ? 'border-blue-200 shadow-blue-500/10' : 'border-slate-100'}`}
                  >
                    <div className="relative mb-5">
                      <div className={`w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-[5px] ${student.is_student_of_month ? 'border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'border-slate-50 shadow-md'} bg-slate-100 flex items-center justify-center flex-shrink-0 relative z-10`}>
                        {student.image_url ? (
                          <img src={API_BASE + student.image_url} alt={student.student_name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-4xl font-black text-slate-300">{student.student_name.charAt(0)}</span>
                        )}
                      </div>
                      {/* Decorative blue accent behind the image for student of the month */}
                      {student.is_student_of_month && (
                        <div className="absolute -top-2 -right-2 w-12 h-12 bg-blue-500 rounded-full blur-xl opacity-50 z-0"></div>
                      )}
                    </div>
                    
                    <h4 className={`text-xl font-bold mb-1.5 ${student.is_student_of_month ? 'text-blue-600' : 'text-slate-800'}`}>
                      {student.student_name}
                    </h4>
                    
                    <p className="text-[13px] font-medium text-slate-500 mb-6 lowercase tracking-wide">
                      class : {student.class_level} {student.section}
                    </p>
                    
                    <div className={`mt-auto pt-4 border-t w-full ${student.is_student_of_month ? 'border-blue-100 text-blue-500 font-bold text-sm' : 'border-slate-100 text-slate-400 text-xs font-medium'}`}>
                      {student.details || "Shining Star of the Month"}
                    </div>
                  </motion.div>
                ));
              })()}
            </div>

          </div>
        )}

      </div>

      {/* Subtle fade overlay at top and bottom to blend with surrounding sections */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
