"use client";
import { motion } from "framer-motion";
import { ArrowRight, MonitorPlay, MapPin, GraduationCap } from "lucide-react";
import { schoolInfo } from "@/lib/data";
import Link from "next/link";
import { useState } from "react";

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── Background ── */}
      <div className="absolute inset-0">
        {/* Video background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/webistebgvid.mp4"
        />
        {/* Dark overlay so text stays legible */}
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.75)" }} />

      </div>

      {/* ── Hero Content ── */}
      <div
        className="relative z-10 flex-1 flex items-center justify-center px-4"
        style={{ paddingTop: "calc(var(--navbar-height) + 3rem)", paddingBottom: "4rem" }}
      >
        <div className="text-center max-w-4xl mx-auto w-full">

          {/* ── School Name ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            {/* Thin decorative rule above name */}
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="flex-1 max-w-[80px] h-px bg-gradient-to-r from-transparent to-gold-400/70" />
              <span className="text-gold-400/80 text-xs tracking-[0.35em] uppercase font-semibold">Est. {schoolInfo.established}</span>
              <span className="flex-1 max-w-[80px] h-px bg-gradient-to-l from-transparent to-gold-400/70" />
            </div>

            <h1
              className="text-white leading-[1.05] tracking-tight"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 900,
                fontSize: "clamp(3rem, 7.5vw, 6rem)",
                textShadow: "0 4px 30px rgba(0,0,0,0.5)",
              }}
            >
              Little Buds
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #ffffff 0%, #FCD34D 50%, #ffffff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Public School
              </span>
            </h1>
          </motion.div>

          {/* ── Location + Tagline row ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-10"
          >
            <span className="flex items-center gap-2 text-white/60 text-sm font-medium">
              <MapPin size={13} className="text-gold-400 flex-shrink-0" />
              Palpora, Pattan · Baramulla, J&K
            </span>
            <span className="hidden sm:block w-px h-4 bg-white/20" />
            <span className="flex items-center gap-2 text-sm font-semibold text-gold-300">
              <GraduationCap size={14} className="flex-shrink-0" />
              {schoolInfo.tagline}
            </span>
          </motion.div>



          {/* ── CTA Buttons ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-14"
          >
            {/* Primary — gold button, slight rounding */}
            <Link
              href="#admission-process"
              className="group inline-flex items-center gap-4 text-white font-bold text-base px-10 py-4 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #F5A623 0%, #d97c10 100%)",
                boxShadow: "0 4px 24px rgba(245,166,35,0.50)",
                fontSize: "1.05rem",
              }}
            >
              Apply Now
              <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Secondary — ghost outline, slight rounding */}
            <button
              onClick={() => setVideoOpen(true)}
              className="group inline-flex items-center gap-4 text-white/85 font-bold text-base px-10 py-4 rounded-lg transition-all duration-300 hover:text-white hover:border-white/50 hover:-translate-y-0.5"
              style={{
                border: "1.5px solid rgba(255,255,255,0.40)",
                backdropFilter: "blur(8px)",
                background: "rgba(255,255,255,0.06)",
                fontSize: "1.05rem",
              }}
            >
              <MonitorPlay size={18} className="text-white/70 group-hover:text-white transition-colors" />
              Virtual Tour
            </button>
          </motion.div>

          {/* ── Scroll indicator ── */}
          <motion.div
            className="flex flex-col items-center gap-2 text-white/35 text-[11px] tracking-widest uppercase"
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
          >
            <span>Scroll to explore</span>
            <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5">
              <div className="w-0.5 h-1.5 bg-gold-400/70 rounded-full animate-bounce" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Video Modal ── */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div className="relative w-full max-w-4xl aspect-video bg-primary-900 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-center h-full text-white text-xl font-semibold">
              🎬 School Tour Video — Coming Soon
            </div>
            <button
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full w-8 h-8 flex items-center justify-center hover:bg-accent-600 transition-colors"
              onClick={() => setVideoOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
