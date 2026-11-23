"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function PrincipalMessage() {
  return (
    <section id="principal-message" className="section-padding bg-slate-50 relative overflow-hidden">
      <div className="container-max px-6 lg:px-16">

        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">

          {/* Image Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] rounded-[28px] overflow-hidden shadow-lg border-4 border-white">
              {/* Soft blue glow backdrop */}
              <div className="absolute inset-0 bg-blue-500/10 mix-blend-multiply z-10 pointer-events-none" />

              <Image
                src="/images/principal.JPG"
                alt="Principal of Little Buds Public School"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Floating Pill */}
              <div className="absolute bottom-6 left-6 bg-white px-5 py-2.5 rounded-[14px] shadow-lg z-20">
                <span className="font-bold text-school-darkblue text-[14px]">Principal</span>
              </div>
            </div>
          </motion.div>

          {/* Content Right (White Card) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="bg-white rounded-[28px] p-8 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full flex flex-col">

              {/* Card Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-school-blue rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
                  <MessageCircle size={24} strokeWidth={2} className="fill-white/20" />
                </div>
                <h3 className="text-2xl font-bold text-school-blue">Principal's Message</h3>
              </div>

              {/* Message Text */}
              <div className="space-y-5 text-[15px] text-slate-600 leading-[1.8] flex-1">
                <p className="font-bold text-school-darkblue text-[16px]">
                  Dear Parents, Students, and Well-Wishers,
                </p>
                <p>
                  It is my privilege to welcome you to <strong className="font-bold text-slate-800">Little Buds Public School, Palpora Pattan</strong>. We believe every child is a unique bud with immense potential. Our mission is to nurture that potential through quality education, strong values, and holistic development.
                </p>
                <p>
                  We are committed to a balanced approach — combining academic excellence, co-curricular activities, and character building — so that every student grows into a confident learner and a responsible citizen ready to face the world.
                </p>
              </div>

              {/* Quote/Signature Box */}
              <div className="mt-8 bg-blue-50/50 rounded-2xl p-6 border border-blue-100/50 text-right">
                <p className="text-school-blue italic font-medium text-[15px] mb-4 text-left">
                  "Wish you enter to learn and leave to enlighten the world."
                </p>
                <div className="inline-block text-right">
                  <p className="text-slate-500 text-sm italic mb-0.5">Regards,</p>
                  <p className="text-school-blue font-bold text-lg leading-none mb-1">Fahmeeda Manzoor</p>
                  <p className="text-slate-400 text-[13px]">Principal</p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
