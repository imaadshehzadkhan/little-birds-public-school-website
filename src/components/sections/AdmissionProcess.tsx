"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { admissionSteps } from "@/lib/data";

export default function AdmissionProcess() {
  return (
    <section id="admission-process" className="py-20 bg-[#0d1829] relative overflow-hidden">

      {/* subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />

      {/* Decorative gold glow top-left */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 70%)" }}
      />
      {/* Decorative blue glow bottom-right */}
      <div
        className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(26,63,168,0.20) 0%, transparent 70%)" }}
      />

      <div className="container-max px-6 lg:px-16 relative z-10">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-gold-400 bg-gold-400/10 border border-gold-400/20 px-4 py-1.5 rounded-full mb-4">
            Admissions
          </span>
          <h2 className="text-[32px] md:text-[42px] font-display font-black text-white mb-4 leading-tight">
            How to Join <span className="text-gold-400">LBPS</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto leading-relaxed">
            Our admission process is simple, transparent, and student-friendly. Follow these easy steps to become part of the LBPS family.
          </p>
        </div>

        {/* Steps — all in one row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {admissionSteps.slice(0, 4).map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-gold-400/40 transition-all duration-300 group"
            >
              {/* Subtle gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-500 to-gold-300 rounded-t-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Step number */}
              <span className="block text-gold-400 font-black text-2xl mb-3 font-mono">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Connector arrow — hidden on last */}
              {i < 3 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-gold-400/40 z-10">
                  <ArrowRight size={18} />
                </div>
              )}

              <h3 className="text-white font-bold text-[15px] mb-2 leading-snug group-hover:text-gold-300 transition-colors">
                {step.title}
              </h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl p-7 flex flex-col sm:flex-row items-center justify-between gap-5"
          style={{
            background: "linear-gradient(135deg, rgba(26,63,168,0.30) 0%, rgba(245,166,35,0.15) 100%)",
            border: "1px solid rgba(245,166,35,0.25)",
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(245,166,35,0.15), transparent 70%)" }}
          />
          <div className="relative z-10">
            <p className="text-white font-bold text-lg mb-1">Ready to Join Our Community?</p>
            <p className="text-slate-400 text-sm">Applications for the upcoming academic year are now open.</p>
          </div>
          <a
            href="/admissions/process"
            className="relative z-10 flex-shrink-0 inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-bold text-sm px-7 py-3 rounded-xl transition-all duration-200 hover:shadow-gold hover:-translate-y-0.5"
          >
            Apply Now <ArrowRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
