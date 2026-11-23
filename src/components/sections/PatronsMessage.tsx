"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function PatronsMessage() {
  return (
    <section id="patrons-message" className="section-padding bg-slate-50 relative overflow-hidden">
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
              {/* Soft green glow backdrop */}
              <div className="absolute inset-0 bg-emerald-500/10 mix-blend-multiply z-10 pointer-events-none" />

              <Image
                src="/images/patron.JPG"
                alt="Patron of Little Buds Public School"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Floating Pill */}
              <div className="absolute bottom-6 left-6 bg-white px-5 py-2.5 rounded-[14px] shadow-lg z-20">
                <span className="font-bold text-school-darkblue text-[14px]">Patron</span>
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
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/20">
                  <MessageCircle size={24} strokeWidth={2} className="fill-white/20" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-600">Patron's Message</h3>
              </div>

              {/* Message Text */}
              <div className="space-y-5 text-[15px] text-slate-600 leading-[1.8] flex-1">
                <p className="font-bold text-school-darkblue text-[16px]">
                  Dear Parents, Students, and Well-Wishers,
                </p>
                <p>
                  Founded with a transformative vision: to provide quality education to our communities at affordable fees while producing elite human assets for society.
                </p>
                <p>
                  Our mission is to provide services leading to quality education by adopting a holistic and dynamic curriculum, providing an emotionally safe and morally invigorating environment to all types of learners. We strive to achieve excellence in education with simultaneous development of body, mind, and soul.
                </p>
                <p>
                  We look to the society through their bright future. Our children are our real asset and it is the first and foremost duty of every parent to give them best education and best schooling. I am confident that <strong className="font-bold text-slate-800">Little Buds Public School</strong> will be up to the expectations, <em className="italic font-medium">Insha Allah!</em>
                </p>
              </div>

              {/* Quote/Signature Box */}
              <div className="mt-8 bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100/50 text-right">
                <p className="text-emerald-600 italic font-medium text-[15px] mb-4 text-left">
                  "Education is the most powerful weapon which you can use to change the world."
                </p>
                <div className="inline-block text-right">
                  <p className="text-slate-500 text-sm italic mb-0.5">Regards,</p>
                  <p className="text-emerald-600 font-bold text-lg leading-none mb-1">Mubashir Ahmad Khan</p>
                  <p className="text-slate-400 text-[13px]">Founder & Patron</p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
