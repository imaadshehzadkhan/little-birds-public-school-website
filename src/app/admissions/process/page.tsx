"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, FileText, CheckCircle2 } from "lucide-react";

const steps = [
  { step: "01", title: "Application Form", desc: "Fill out our comprehensive online application form." },
  { step: "02", title: "Document Submission", desc: "Submit all required documents including academic records." },
  { step: "03", title: "Entrance Assessment", desc: "Participate in our admission assessment." },
  { step: "04", title: "Interview Process", desc: "Attend a personal interaction with our admission committee." },
  { step: "05", title: "Admission Decision", desc: "Receive your admission decision and enrollment information." },
];

const docs = [
  "Birth Certificate (Original + Photocopy)",
  "Aadhar Card of Student & Parents",
  "Previous Academic Records / Report Card",
  "Transfer Certificate (TC) from previous school",
  "Passport-size photographs (4 copies)",
  "Caste Certificate (if applicable)",
];

export default function AdmissionProcessPage() {
  return (
    <main className="pt-navbar min-h-screen bg-slate-50">

      {/* COMPACT HERO */}
      <section 
        className="relative h-[280px] flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: "url('/images/admission.JPG')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-school-darkblue/90 via-school-darkblue/40 to-transparent" />
        
        <div className="relative z-10 px-6">
          <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-gold-400 mb-3">
            Admissions 2025–26
          </span>
          <h1 className="text-3xl md:text-4xl font-display font-black text-white mb-4">
            Admission Process
          </h1>
          <p className="text-blue-100/90 text-sm max-w-lg mx-auto">
            Your journey to excellence begins here. Review our streamlined process and required documents before applying.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max px-6 max-w-5xl mx-auto">
          
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* LEFT COL: Steps */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                <h2 className="text-xl font-bold text-school-darkblue mb-6 flex items-center gap-2">
                  <FileText className="text-gold-500" size={20} /> How to Apply
                </h2>
                
                <div className="space-y-6">
                  {steps.map((step, i) => (
                    <motion.div 
                      key={step.step}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-school-blue font-bold text-xs flex items-center justify-center mt-1 border border-blue-100">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-800 mb-1">{step.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <Link href="/admissions/apply" className="inline-flex items-center gap-2 bg-school-blue hover:bg-school-darkblue text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors w-full sm:w-auto justify-center">
                    Start Online Application <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COL: Documents */}
            <div className="lg:col-span-1">
              <div className="bg-school-darkblue rounded-2xl shadow-sm border border-school-blue/30 p-8 text-white h-full sticky top-24">
                <h3 className="text-lg font-bold text-white mb-2">Required Documents</h3>
                <p className="text-blue-200/80 text-xs leading-relaxed mb-6">
                  Please keep these documents ready. Original documents must be produced at the time of admission.
                </p>
                
                <ul className="space-y-4">
                  {docs.map((doc, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-blue-100/90">
                      <CheckCircle2 size={16} className="text-gold-400 mt-0.5 flex-shrink-0" />
                      <span className="leading-snug">{doc}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs text-white/50 mb-2 uppercase tracking-wider font-semibold">Have Questions?</p>
                  <p className="text-sm text-white mb-1">Call: <a href="tel:+918899199441" className="text-gold-400 hover:underline">+91 88991 99441</a></p>
                  <p className="text-sm text-white">Email: <a href="mailto:info@lbps.edu.in" className="text-gold-400 hover:underline">info@lbps.edu.in</a></p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
