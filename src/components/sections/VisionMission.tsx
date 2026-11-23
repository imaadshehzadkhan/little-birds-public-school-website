"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Eye, CheckCircle2 } from "lucide-react";

export default function VisionMission() {
  return (
    <section id="vision-mission" className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-emerald-100/60 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-blue-100/60 blur-[120px]" />
      </div>

      <div className="relative container-max px-6 lg:px-16">

        {/* ── Section Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-emerald-600 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full mb-4"
          >
            Who We Are
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-[34px] md:text-[44px] font-display font-black text-school-darkblue leading-tight mb-4"
          >
            Our Vision &amp; Mission
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-base leading-relaxed"
          >
            The guiding principles and aspirations that shape every decision we make at Little Buds Public School.
          </motion.p>
        </div>

        {/* ── MISSION ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row items-stretch gap-0 mb-20 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
        >
          {/* Image Panel */}
          <div className="relative w-full lg:w-[48%] min-h-[320px] lg:min-h-[480px]">
            <Image
              src="/images/ourmission.JPG"
              alt="Our Mission"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
            {/* floating badge */}
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <Target size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-emerald-800 font-bold text-sm tracking-wide uppercase">Our Mission</span>
            </div>
          </div>

          {/* Content Panel */}
          <div className="w-full lg:w-[52%] bg-white p-8 md:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-10 bg-emerald-500 rounded-full" />
              <h3 className="text-3xl md:text-4xl font-display font-black text-emerald-600">Mission</h3>
            </div>

            <p className="text-slate-600 leading-relaxed mb-7 text-[15px]">
              At Little Buds Public School, our mission is to provide a nurturing and inclusive environment where every child can grow intellectually, emotionally, socially, and morally — blending{" "}
              <strong className="text-emerald-700">academic excellence</strong> with{" "}
              <strong className="text-emerald-700">values, creativity, and life skills</strong>.
            </p>

            <ul className="space-y-3 mb-7">
              {[
                { label: "Academic Excellence", desc: "Strong foundation through innovative, student-centred teaching." },
                { label: "Holistic Development", desc: "Fostering creativity, critical thinking, sports, and the arts." },
                { label: "Value-Based Education", desc: "Instilling discipline, empathy, and absolute integrity." },
                { label: "Technology & Community", desc: "Embracing modern tools and shaping responsible citizens." },
              ].map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <span className="text-slate-600 text-[14px] leading-snug">
                    <strong className="text-slate-800">{item.label}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>

            <div className="bg-emerald-50 border-l-4 border-emerald-500 px-5 py-4 rounded-r-2xl">
              <p className="text-emerald-800 text-[13px] italic font-medium leading-relaxed">
                &ldquo;Guiding every child to discover their potential and grow into confident individuals who will make a meaningful difference.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── VISION ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row-reverse items-stretch gap-0 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
        >
          {/* Image Panel */}
          <div className="relative w-full lg:w-[48%] min-h-[320px] lg:min-h-[480px]">
            <Image
              src="/images/ourvisionimg.jpg"
              alt="Our Vision"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
            {/* floating badge */}
            <div className="absolute top-6 right-6 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <Eye size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-blue-800 font-bold text-sm tracking-wide uppercase">Our Vision</span>
            </div>
          </div>

          {/* Content Panel */}
          <div className="w-full lg:w-[52%] bg-white p-8 md:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-10 bg-blue-600 rounded-full" />
              <h3 className="text-3xl md:text-4xl font-display font-black text-blue-600">Vision</h3>
            </div>

            <p className="text-slate-600 leading-relaxed mb-7 text-[15px]">
              Our vision is to create a nurturing and stimulating environment where every child blossoms into a confident, compassionate, and responsible individual — balancing{" "}
              <strong className="text-blue-700">academic excellence</strong> with{" "}
              <strong className="text-blue-700">moral values and creativity</strong>.
            </p>

            <ul className="space-y-3 mb-7">
              {[
                { label: "Empowering Students", desc: "Equipping learners with critical thinking and problem-solving skills." },
                { label: "Character Building", desc: "Instilling integrity, empathy, and shaping responsible citizens." },
                { label: "Innovation & Tradition", desc: "Embracing modern technology while preserving cultural values." },
                { label: "Global & Community Ready", desc: "Fostering social responsibility to thrive as global citizens." },
              ].map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-blue-500 mt-0.5 flex-shrink-0" strokeWidth={2} />
                  <span className="text-slate-600 text-[14px] leading-snug">
                    <strong className="text-slate-800">{item.label}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>

            <div className="bg-blue-50 border-l-4 border-blue-600 px-5 py-4 rounded-r-2xl">
              <p className="text-blue-800 text-[13px] italic font-medium leading-relaxed">
                &ldquo;A place where every child&apos;s potential is recognized, education goes beyond textbooks, and students grow into lifelong learners.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
