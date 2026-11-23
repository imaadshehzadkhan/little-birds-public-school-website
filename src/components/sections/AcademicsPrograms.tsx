"use client";
import { motion } from "framer-motion";
import { ArrowRight, Book, GraduationCap, Microscope, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const programs = [
  {
    title: "Elementary Education",
    description: "Building strong foundations in core subjects while fostering creativity and critical thinking skills.",
    icon: Book,
    color: "bg-blue-600",
    image: "/images/1.JPG",
  },
  {
    title: "Middle School",
    description: "Challenging academics balanced with opportunities for personal growth and exploration.",
    icon: GraduationCap,
    color: "bg-emerald-500",
    image: "/images/2.JPG",
  },
  {
    title: "High School",
    description: "Rigorous curriculum preparing students for college success with advanced courses and guidance.",
    icon: Trophy,
    color: "bg-purple-500",
    image: "/images/3.JPG",
  },
  {
    title: "STEM Excellence",
    description: "Science, technology, and math with hands-on labs.",
    icon: Microscope,
    color: "bg-orange-500",
    image: "/images/4.JPG",
  }
];

export default function AcademicsPrograms() {
  return (
    <section id="academics-programs" className="section-padding bg-slate-50/50">
      <div className="container-max px-6 lg:px-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[32px] md:text-[44px] font-display font-black text-school-darkblue mb-4"
          >
            Academics & <span className="text-school-blue">Programs</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-[16px] md:text-[18px] leading-relaxed max-w-3xl mx-auto mb-6"
          >
            Our comprehensive academic programs are designed to challenge students intellectually while nurturing their natural curiosity and love of learning.
          </motion.p>
          
          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-3"
          >
            <div className="w-16 h-[2px] bg-emerald-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-school-blue" />
            <div className="w-16 h-[2px] bg-school-blue" />
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden flex flex-col group border border-slate-100"
            >
              {/* Image */}
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                {/* Floating Icon */}
                <div className={`absolute top-3 right-3 w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg ${program.color}`}>
                  <program.icon size={20} strokeWidth={2.5} />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-bold text-school-darkblue mb-3 leading-tight">
                  {program.title}
                </h3>
                <p className="text-slate-600 text-[14px] md:text-[15px] leading-relaxed mb-6 flex-1">
                  {program.description}
                </p>
                <Link 
                  href="#" 
                  className="inline-flex items-center gap-1.5 text-emerald-600 font-bold text-[14px] hover:text-emerald-700 transition-colors group/link mt-auto"
                >
                  Learn more 
                  <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
