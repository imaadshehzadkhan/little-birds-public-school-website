"use client";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";

const statItems = [
  { end: 20,   suffix: "+", label: "Years of\nExcellence", color: "#60a5fa" },
  { end: 1200, suffix: "+", label: "Students\nEnrolled",   color: "#F5A623" },
  { end: 80,   suffix: "+", label: "Qualified\nTeachers",  color: "#34d399" },
];

/* ── Animated counter ── */
function CountUp({ end, suffix, color }: { end: number; suffix: string; color: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const duration = 1600;
    const totalSteps = Math.round(duration / 16);
    const increment = Math.ceil(end / totalSteps);
    const timer = setInterval(() => {
      cur += increment;
      if (cur >= end) { setCount(end); clearInterval(timer); }
      else setCount(cur);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <span ref={ref} className="font-display font-black leading-none" style={{ color, fontSize: "clamp(1.9rem, 3vw, 2.5rem)" }}>
      {count}{suffix}
    </span>
  );
}

export default function AboutUs() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max px-6 lg:px-16">

        {/* ── Tag ── */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3 mb-3">
          <span className="w-8 h-px bg-gold-400" />
          <span className="text-gold-600 text-[11px] font-black tracking-[0.22em] uppercase">About Us</span>
        </motion.div>

        {/* ── Heading ── */}
        <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
          className="mb-2 leading-[1.15]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 900, fontSize: "clamp(1.85rem, 3.5vw, 2.7rem)", color: "#0a1f60" }}
        >
          Welcome to{" "}
          <span style={{ background: "linear-gradient(90deg, #F5A623, #d97c10)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Little Buds Public School
          </span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}
          className="text-slate-400 text-sm italic mb-10"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          A Nurturing Institution for Holistic Learning
        </motion.p>

        {/* ── Two-column grid ── */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">

          {/* LEFT — Image + 2×2 cards */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">

            {/* School photo */}
            <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
              <Image src="/images/aboutusimg.jpg" alt="Little Buds Public School" fill className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-school-darkblue/90 via-school-darkblue/40 to-transparent px-6 py-5">
                <p className="text-white font-bold text-sm">Little Buds Public School</p>
                <p className="text-gold-300 text-xs mt-0.5">Palpora, Pattan · Baramulla, J&K</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Text + stats + CTA (justified so button aligns to bottom) */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Paragraphs */}
            <div className="space-y-4">
              <p className="text-slate-600 text-[15px] leading-[1.85]">
                In today&apos;s fast-paced world, education has become the cornerstone of success. It not only equips individuals with knowledge but also empowers them to achieve their goals and dreams. With this vision,{" "}
                <strong className="text-school-darkblue font-semibold">Little Buds Public School, Palpora Pattan</strong>{" "}
                has been providing quality education for many years, establishing itself as one of the leading institutions in the region.
              </p>
              <div className="border-l-4 border-gold-400 pl-4 py-0.5">
                <p className="text-slate-600 text-[15px] leading-[1.85]">
                  📍 Located in the serene town of Pattan, the school offers a holistic learning experience for students from Pre-Primary to Secondary levels. Guided by the principle of{" "}
                  <em className="text-school-darkblue font-medium">&ldquo;Inspiring Excellence&rdquo;</em>, our curriculum blends traditional values with modern teaching techniques, making us a preferred choice for parents and students alike.
                </p>
              </div>
            </div>

            {/* ── Animated stats strip ── */}
            <div className="grid grid-cols-3 divide-x divide-slate-100 border border-slate-100 bg-white shadow-sm">
              {statItems.map(({ end, suffix, label, color }, i) => (
                <motion.div key={label}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
                  className="relative group flex flex-col items-center justify-center py-7 gap-2 overflow-hidden"
                >
                  {/* radial glow on hover (subtle light version) */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 50% 60%, ${color}15, transparent 70%)` }} />

                  {/* Count-up number */}
                  <CountUp end={end} suffix={suffix} color={color} />

                  {/* Label */}
                  <span className="text-slate-500 text-[10.5px] font-semibold uppercase tracking-widest text-center leading-snug whitespace-pre-line">
                    {label}
                  </span>

                  {/* bottom sweep line */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
                </motion.div>
              ))}
            </div>

            {/* ── CTA — pushed down with mt-auto to align with bottom cards ── */}
            <div className="mt-auto pt-4">
              <Link href="#contact"
                className="inline-flex items-center gap-2.5 bg-school-blue hover:bg-school-darkblue text-white text-sm font-bold tracking-wide uppercase px-7 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 group"
              >
                Learn More About Us
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform text-gold-300" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
