"use client";
import Image from "next/image";
import Link from "next/link";
import { Building2, FlaskConical, Monitor, BookOpen, Trophy, Bus, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const facilities = [
  {
    title: "Modern Classrooms",
    desc: "Spacious, well-ventilated classrooms equipped with smart boards and modern teaching aids to foster interactive learning.",
    image: "/images/classroom.JPG",
    icon: Building2,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Science Laboratories",
    desc: "Well-equipped Physics, Chemistry, and Biology labs with modern apparatus for practical hands-on learning and experiments.",
    image: "/images/sciencelab.JPG",
    icon: FlaskConical,
    color: "from-green-500 to-emerald-400"
  },
  {
    title: "Computer Lab",
    desc: "State-of-the-art computer lab with high-speed internet and the latest software to enhance digital literacy and programming skills.",
    image: "/images/computerlab.JPG",
    icon: Monitor,
    color: "from-purple-500 to-fuchsia-400"
  },
  {
    title: "Library",
    desc: "Extensive library with thousands of books, journals, and digital resources for research, reading, and holistic development.",
    image: "/images/library.JPG",
    icon: BookOpen,
    color: "from-orange-500 to-red-400"
  },
  {
    title: "Sports Facilities",
    desc: "Extensive sports grounds for cricket, football, volleyball, and indoor games like table tennis to promote physical fitness.",
    image: "/images/sportsfacalities.jpg",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "Transport",
    desc: "Fleet of school buses covering all major routes with GPS tracking and trained staff for safe and secure transportation.",
    image: "/images/transport.JPG",
    icon: Bus,
    color: "from-school-blue to-blue-600"
  }
];

export default function FacilitiesPage() {
  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Our Facilities & Infrastructure
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          State-of-the-art facilities designed to enhance the learning experience and provide a safe, nurturing environment for all our students.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Grid */}
      <section className="container-max px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((item, idx) => (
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
