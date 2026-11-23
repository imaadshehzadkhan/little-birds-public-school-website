"use client";
import Image from "next/image";
import Link from "next/link";
import { Trophy, Medal, Target, Dumbbell, ArrowRight, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

const sports = [
  {
    title: "Cricket Ground",
    desc: "A full-sized, well-maintained cricket ground where students can practice and play competitive matches.",
    image: "/images/sportsfacalities.jpg",
    icon: Target,
    color: "from-green-500 to-emerald-400"
  },
  {
    title: "Football Field",
    desc: "Spacious grassy football field for physical training, team building, and inter-school tournaments.",
    image: "/images/mission.jpg",
    icon: Trophy,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Indoor Games Hub",
    desc: "Dedicated area for table tennis, chess, carrom, and other indoor games to sharpen the mind.",
    image: "/images/vision1.jpg",
    icon: Dumbbell,
    color: "from-purple-500 to-fuchsia-400"
  },
  {
    title: "Athletics Track",
    desc: "Standard running tracks for sprints, relays, and long-distance running during our annual sports day.",
    image: "/images/sportsday.jpg",
    icon: Medal,
    color: "from-orange-500 to-red-400"
  },
  {
    title: "Fitness & Yoga",
    desc: "Daily morning yoga and fitness routines to ensure physical well-being and mental focus.",
    image: "/images/1.JPG",
    icon: HeartPulse,
    color: "from-pink-500 to-rose-400"
  }
];

export default function SportsPage() {
  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Sports & Activities
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Physical education is an integral part of our curriculum. We provide excellent sporting infrastructure to develop future champions.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Grid */}
      <section className="container-max px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sports.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group relative"
            >
              {/* Bottom Gradient Line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.color} z-20`} />

              {/* Image Container */}
              <div className="relative h-[220px] w-full overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                {/* Floating Icon */}
                <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-10 text-school-darkblue">
                  <item.icon size={22} strokeWidth={2.5} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">
                  {item.desc}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <Link href="#" className="inline-flex items-center gap-1 text-school-blue font-bold text-sm hover:text-school-darkblue transition-colors">
                    Learn More <ArrowRight size={16} />
                  </Link>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-school-blue transition-colors" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-school-blue transition-colors delay-75" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-school-blue transition-colors delay-150" />
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
