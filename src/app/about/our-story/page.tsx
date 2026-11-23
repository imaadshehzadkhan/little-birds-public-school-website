"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function OurStoryPage() {
  return (
    <main className="pt-navbar min-h-screen bg-white">
      <section className="section-padding">
        <div className="container-max px-6 lg:px-16">
          
          {/* ── Tag ── */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-gold-400" />
            <span className="text-gold-600 text-[11px] font-black tracking-[0.22em] uppercase">About Us</span>
          </motion.div>

          {/* ── Heading ── */}
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            className="mb-2 leading-[1.15]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 900, fontSize: "clamp(1.85rem, 3.5vw, 2.7rem)", color: "#0a1f60" }}
          >
            Welcome to{" "}
            <span style={{ background: "linear-gradient(90deg, #F5A623, #d97c10)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Little Buds Public School
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="text-slate-400 text-sm italic mb-10"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            A Nurturing Institution for Holistic Learning
          </motion.p>

          {/* ── Two-column grid ── */}
          <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-start">
            
            {/* LEFT — Image */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="relative">
              <div className="relative aspect-[4/3] overflow-hidden shadow-2xl rounded-2xl">
                <Image src="/images/aboutusimg.jpg" alt="Little Buds Public School" fill className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-school-darkblue/90 via-school-darkblue/40 to-transparent px-6 py-5">
                  <p className="text-white font-bold text-sm">Little Buds Public School</p>
                  <p className="text-gold-300 text-xs mt-0.5">Palpora, Pattan · Baramulla, J&K</p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT — Text */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              <div className="space-y-5">
                <p className="text-slate-600 text-[15px] leading-[1.85]">
                  In today&apos;s fast-paced world, education has become the cornerstone of success. It not only equips individuals with knowledge but also empowers them to achieve their goals and dreams. With this vision, <strong>Little Buds Public School, Palpora Pattan</strong> has been providing quality education for many years, establishing itself as one of the leading institutions in the region.
                </p>
                
                <div className="border-l-4 border-gold-400 pl-4 py-0.5">
                  <p className="text-slate-600 text-[15px] leading-[1.85]">
                    📍 Located in the serene town of Pattan, the school offers a holistic learning experience for students from Pre-Primary to Secondary levels. Guided by the principle of <em>&ldquo;Inspiring Excellence&rdquo;</em>, our curriculum blends traditional values with modern teaching techniques, making us a preferred choice for parents and students alike.
                  </p>
                </div>

                <div className="pt-2">
                  <h3 className="font-display font-bold text-school-darkblue text-lg mb-4">🌱 What Sets Us Apart</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-2">
                      <span className="text-gold-500 mt-1 flex-shrink-0">•</span>
                      <p className="text-slate-600 text-[14.5px] leading-relaxed">
                        <strong className="text-school-darkblue">Balanced Approach:</strong> Rooted in the values of ethical Principle&apos;s, we emphasize overall development — academics, character, and compassion.
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-500 mt-1 flex-shrink-0">•</span>
                      <p className="text-slate-600 text-[14.5px] leading-relaxed">
                        <strong className="text-school-darkblue">Dedicated Faculty:</strong> Our highly qualified and experienced teachers are not just mentors but role models, guiding students in both academics and personal growth.
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-500 mt-1 flex-shrink-0">•</span>
                      <p className="text-slate-600 text-[14.5px] leading-relaxed">
                        <strong className="text-school-darkblue">Personalized Attention:</strong> With a low student-teacher ratio, every child receives the care and focus needed for their all-round development.
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-500 mt-1 flex-shrink-0">•</span>
                      <p className="text-slate-600 text-[14.5px] leading-relaxed">
                        <strong className="text-school-darkblue">Smart Learning:</strong> Equipped with smart classrooms and e-learning tools, we make education engaging, interactive, and future-ready.
                      </p>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-500 mt-1 flex-shrink-0">•</span>
                      <p className="text-slate-600 text-[14.5px] leading-relaxed">
                        <strong className="text-school-darkblue">Beyond Academics:</strong> We instill the importance of community service, social responsibility, and extracurricular activities to nurture responsible citizens of tomorrow.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
}
