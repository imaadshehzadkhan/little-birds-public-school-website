"use client";
import { motion } from "framer-motion";
import { GraduationCap, Microscope, BookOpen, Trophy, Palette, Monitor } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { offerings } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  GraduationCap, Microscope, BookOpen, Trophy, Palette, Monitor,
};

const colorMap = {
  blue: {
    bg:     "bg-primary-50",
    border: "border-primary-100",
    icon:   "bg-primary-100 text-primary-700",
    hover:  "hover:border-primary-300 hover:bg-primary-50",
    badge:  "bg-primary-600",
    number: "text-primary-100",
  },
  gold: {
    bg:     "bg-gold-50",
    border: "border-gold-100",
    icon:   "bg-gold-100 text-gold-700",
    hover:  "hover:border-gold-300 hover:bg-gold-50",
    badge:  "bg-gold-500",
    number: "text-gold-100",
  },
  red: {
    bg:     "bg-accent-50",
    border: "border-accent-100",
    icon:   "bg-accent-100 text-accent-700",
    hover:  "hover:border-accent-300 hover:bg-accent-50",
    badge:  "bg-accent-600",
    number: "text-accent-100",
  },
};

export default function WhatWeOffer() {
  return (
    <section id="offerings" className="section-padding bg-white">
      <div className="container-max w-full">
        <SectionTitle
          tag="What We Offer"
          title="Facilities &"
          highlight="Excellence"
          subtitle="We provide a comprehensive, world-class learning environment where every student can discover their potential and thrive."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {offerings.map((item, i) => {
            const Icon   = iconMap[item.icon] || GraduationCap;
            const colors = colorMap[item.color as keyof typeof colorMap] || colorMap.blue;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                whileHover={{ y: -6 }}
                className={`group relative p-7 rounded-2xl border ${colors.border} ${colors.hover} bg-white transition-all duration-300 shadow-card hover:shadow-card-hover cursor-default overflow-hidden`}
              >
                {/* Big number watermark */}
                <span className={`absolute -top-3 -right-2 font-black text-[80px] leading-none select-none pointer-events-none ${colors.number} opacity-30`}>
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${colors.icon} flex items-center justify-center mb-5 transition-transform group-hover:scale-110 duration-300`}>
                  <Icon size={26} />
                </div>

                <h3 className="font-display font-bold text-primary-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* Bottom accent bar */}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${colors.badge} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
