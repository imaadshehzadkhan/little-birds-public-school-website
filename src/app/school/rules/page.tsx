"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const rulesData = {
  "General Rules": [
    "Students must reach school at least 10 minutes before the morning assembly.",
    "Every student must carry their school diary daily.",
    "Parents are requested to check the school diary regularly for any communication from teachers.",
    "Students should maintain cleanliness in the school premises.",
    "Use of mobile phones is strictly prohibited in the school premises.",
    "Students are responsible for their belongings. The school will not be responsible for any loss."
  ],
  "Attendance": [
    "A minimum of 75% attendance is mandatory for all students.",
    "Leave applications must be submitted in advance and approved by the class teacher.",
    "In case of illness, a medical certificate must be submitted upon return.",
    "Long leaves will only be granted in exceptional circumstances with prior permission from the Principal.",
    "Students absent for more than 10 consecutive days without notice may be struck off the rolls."
  ],
  "Uniform": [
    "Students must wear the prescribed school uniform on all working days.",
    "Sports uniform should be worn only on days when there are sports activities.",
    "Shoes must be clean and polished.",
    "Boys must maintain short and neat haircuts.",
    "Girls with long hair must tie it neatly with black hair bands.",
    "No jewelry is allowed except for small ear studs for girls."
  ],
  "Discipline": [
    "Students must behave respectfully towards teachers, staff, and fellow students.",
    "Any form of bullying or harassment will be dealt with severely.",
    "Damaging school property will result in appropriate penalties.",
    "Students must maintain silence in classrooms, corridors, and library.",
    "Fighting or using abusive language is strictly prohibited."
  ],
  "Examination": [
    "Students must be present for all examinations.",
    "No re-examination will be conducted except in cases of serious illness with medical proof.",
    "Any student found using unfair means during examinations will be severely penalized.",
    "Report cards must be signed by parents/guardians and returned to the class teacher.",
    "A minimum of 40% marks in each subject is required for promotion to the next class."
  ]
};

type TabKey = keyof typeof rulesData;
const tabs: TabKey[] = ["General Rules", "Attendance", "Uniform", "Discipline", "Examination"];

export default function RulesPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("General Rules");

  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          School Rules & Regulations
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Guidelines for students to ensure discipline and proper functioning
        </p>
        <div className="w-16 h-1 bg-gold-500 mx-auto mt-6 rounded-full" />
      </section>

      {/* Content */}
      <section className="container-max px-6 max-w-5xl mx-auto">
        
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Tabs */}
          <div className="flex flex-wrap border-b border-slate-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-bold transition-colors ${
                  activeTab === tab 
                    ? "bg-school-blue text-white" 
                    : "bg-transparent text-slate-600 hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-10 min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {rulesData[activeTab].map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-50 border border-blue-100 text-school-blue font-bold text-sm flex items-center justify-center mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                      {rule}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
        </div>
      </section>

    </main>
  );
}
