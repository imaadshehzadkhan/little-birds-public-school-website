"use client";
import { motion } from "framer-motion";
import { CalendarCheck, Users, Ratio, BadgeCheck } from "lucide-react";
import { schoolInfo } from "@/lib/data";

const metrics = [
  {
    icon: CalendarCheck,
    value: schoolInfo.established,
    label: "Year Founded",
    sub: `Established in ${schoolInfo.established}`,
    accent: "#60a5fa",
  },
  {
    icon: Users,
    value: "1200+",
    label: "Students Enrolled",
    sub: "Pre-Primary to Grade 10",
    accent: "#34d399",
  },
  {
    icon: Ratio,
    value: "15 : 1",
    label: "Student-Teacher Ratio",
    sub: "Personalized attention for every child",
    accent: "#F5A623",
  },
  {
    icon: BadgeCheck,
    value: "J&K Govt",
    label: "Recognised",
    sub: "Government of J&K approved institution",
    accent: "#a78bfa",
  },
];

export default function Stats() {
  return (
    <section
      className="w-full py-0"
      style={{
        background: "linear-gradient(180deg, #080f20 0%, #0d1a50 50%, #080f20 100%)",
      }}
    >
      {/* Top border line */}
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(245,166,35,0.5), transparent)" }} />

      <div className="container-max px-6 lg:px-16 py-12">
        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/8">
          {metrics.map(({ icon: Icon, value, label, sub, accent }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative px-8 py-10 flex flex-col gap-4 overflow-hidden"
            >
              {/* Hover glow background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at 30% 50%, ${accent}12, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${accent}15`,
                  border: `1.5px solid ${accent}35`,
                }}
              >
                <Icon size={22} style={{ color: accent }} />
              </div>

              {/* Big value */}
              <div
                className="font-display font-black leading-none transition-all duration-300"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                  color: accent,
                }}
              >
                {value}
              </div>

              {/* Label */}
              <div className="text-white font-bold text-[13px] leading-snug">{label}</div>

              {/* Sub text */}
              <div className="text-white/40 text-xs leading-relaxed">{sub}</div>

              {/* Bottom accent line — grows on hover */}
              <div
                className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom border line */}
      <div className="w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(245,166,35,0.3), transparent)" }} />
    </section>
  );
}
