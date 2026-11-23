"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

const AUTOPLAY_INTERVAL = 5000;

const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "60%" : "-60%",
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-60%" : "60%",
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.4, ease: EASE },
  }),
};

export default function Testimonials() {
  const [index, setIndex]   = useState(0);
  const [direction, setDir] = useState(1);

  const go = useCallback((dir: number) => {
    setDir(dir);
    setIndex(prev => (prev + dir + testimonials.length) % testimonials.length);
  }, []);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => go(1), AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [go]);

  const t = testimonials[index];

  return (
    <section
      id="testimonials"
      className="py-10 relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #0d1a50 0%, #0F2060 40%, #091540 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(26,63,168,0.25) 0%, transparent 70%)" }}
      />

      <div className="container-max px-6 lg:px-16 relative z-10">

        {/* ── Header ── */}
        <div className="text-center mb-7">
          <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-gold-400 bg-gold-400/10 border border-gold-400/20 px-3 py-1 rounded-full mb-3">
            Voices from Our Community
          </span>
          <h2 className="text-[24px] md:text-[32px] font-display font-black text-white leading-tight mb-2">
            Testimonials
          </h2>
          <p className="text-blue-200/70 text-sm max-w-lg mx-auto">
            Hear from our students, parents, and alumni about their experiences at LBPS.
          </p>
        </div>

        {/* ── Carousel Card ── */}
        <div className="max-w-2xl mx-auto">
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
              minHeight: 200,
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="p-6 md:p-7"
              >
                {/* Quote mark + Stars row */}
                <div className="flex items-center justify-between mb-4">
                  <Quote size={28} className="text-gold-400/60" style={{ transform: "scaleX(-1)" }} />
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} size={12} className="text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                </div>

                {/* Quote text */}
                <p className="text-white/90 text-[13px] md:text-[14px] leading-relaxed italic mb-5 font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-black text-xs text-white border-2 border-gold-400/60"
                    style={{ background: "linear-gradient(135deg, #1A3FA8, #0F2060)" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-bold text-[13px] leading-snug">{t.name}</p>
                    <p className="text-gold-400 text-[11px] font-semibold mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Controls ── */}
          <div className="flex items-center justify-center gap-4 mt-4">
            {/* Prev */}
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white border border-white/20 hover:border-gold-400 hover:bg-gold-400/10 transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft size={15} />
            </button>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width:  i === index ? 24 : 8,
                    height: 8,
                    background: i === index ? "#F5A623" : "rgba(255,255,255,0.25)",
                  }}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white border border-white/20 hover:border-gold-400 hover:bg-gold-400/10 transition-all duration-200 hover:scale-110"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
