"use client";
import Image from "next/image";
import Link from "next/link";
import { Bus, Map, ShieldCheck, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const transport = [
  {
    title: "Our Bus Fleet",
    desc: "A modern fleet of well-maintained school buses equipped with speed governors and first-aid kits.",
    image: "/images/transport.JPG",
    icon: Bus,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Extensive Routes",
    desc: "We cover all major locations across Pattan and surrounding areas to ensure comfortable commutes.",
    image: "/images/bus2.JPG",
    icon: Map,
    color: "from-green-500 to-emerald-400"
  },
  {
    title: "Student Safety",
    desc: "Every bus has a trained driver and a dedicated female attendant to ensure student safety at all times.",
    image: "/images/bus3.JPG",
    icon: ShieldCheck,
    color: "from-purple-500 to-fuchsia-400"
  },
  {
    title: "GPS Tracking",
    desc: "Real-time GPS tracking enabled on all buses, allowing parents to monitor arrival and departure times.",
    image: "/images/bus4.JPG",
    icon: MapPin,
    color: "from-orange-500 to-red-400"
  }
];

export default function TransportPage() {
  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Transport Services
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Safe, reliable, and comfortable daily transportation for our students across the region.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Grid */}
      <section className="container-max px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {transport.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group relative"
            >
              {/* Bottom Gradient Line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${item.color} z-20`} />

              {/* Image Container */}
              <div className="relative h-[180px] w-full overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                {/* Floating Icon */}
                <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-10 text-school-darkblue">
                  <item.icon size={22} strokeWidth={2.5} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">
                  {item.desc}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                  <Link href="#" className="inline-flex items-center gap-1 text-school-blue font-bold text-sm hover:text-school-darkblue transition-colors">
                    Learn More <ArrowRight size={16} />
                  </Link>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-school-blue transition-colors" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-school-blue transition-colors delay-75" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-school-blue transition-colors delay-150" />
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
