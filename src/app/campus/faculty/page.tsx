"use client";
import Image from "next/image";
import Link from "next/link";
import { Users, GraduationCap, Award, BookOpen, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const faculty = [
  {
    title: "Expert Leadership",
    desc: "Our Principal and Senior Coordinators bring decades of educational experience to guide our institution's vision.",
    image: "/images/mission.jpg",
    icon: Award,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Qualified Teachers",
    desc: "A team of highly qualified and trained educators dedicated to providing personalized attention to every student.",
    image: "/images/vision1.jpg",
    icon: Users,
    color: "from-green-500 to-emerald-400"
  },
  {
    title: "Subject Specialists",
    desc: "Specialized faculty for Sciences, Mathematics, Languages, and Arts to ensure deep subject matter expertise.",
    image: "/images/aboutusimg.jpg",
    icon: BookOpen,
    color: "from-purple-500 to-fuchsia-400"
  },
  {
    title: "Continuous Training",
    desc: "Our teachers undergo regular workshops and training programs to stay updated with modern teaching methodologies.",
    image: "/images/2.JPG",
    icon: GraduationCap,
    color: "from-orange-500 to-red-400"
  }
];

export default function FacultyPage() {
  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Our Faculty
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Meet the dedicated, experienced, and passionate educators who shape the future of our students.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Grid */}
      <section className="container-max px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {faculty.map((item, idx) => (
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
              <div className="relative h-[180px] w-full overflow-hidden">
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
