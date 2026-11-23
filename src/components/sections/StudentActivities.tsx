"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const activityCards = [
  {
    title: "Science Exhibition",
    tag: "Academics",
    img: "/images/scienceexhibition.JPG",
    tagColor: "bg-amber-100 text-amber-700",
  },
  {
    title: "Annual Sports Day",
    tag: "Sports",
    img: "/images/sportsday.jpg",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    title: "Art & Craft Workshop",
    tag: "Arts",
    img: "/images/artpic.JPG",
    tagColor: "bg-pink-100 text-pink-700",
  },
  {
    title: "Cultural Activities",
    tag: "Culture",
    img: "/images/vision1.jpg",
    tagColor: "bg-purple-100 text-purple-700",
  },
];

export default function StudentActivities() {
  return (
    <section id="activities" className="py-20 bg-slate-50">
      <div className="container-max px-6 lg:px-16">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-school-blue bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">
            Student Life
          </span>
          <h2 className="text-[32px] md:text-[40px] font-display font-black text-school-darkblue mb-3">
            Activities &amp; <span className="text-school-blue">Achievements</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            At LBPS, we believe in the all-round development of every student through exciting co-curricular activities, competitions, and events.
          </p>
        </div>

        {/* 4-per-row grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {activityCards.map((activity, i) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Real image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={activity.img}
                  alt={activity.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Tag badge */}
                <span className={`absolute top-3 left-3 px-2.5 py-0.5 text-[11px] font-bold rounded-lg ${activity.tagColor} shadow-sm`}>
                  {activity.tag}
                </span>
              </div>
              {/* Card text */}
              <div className="p-4">
                <h3 className="font-bold text-school-darkblue text-[14px] leading-snug group-hover:text-school-blue transition-colors">
                  {activity.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See All button */}
        <div className="flex justify-center mt-10">
          <button className="inline-flex items-center gap-2 text-school-blue border border-school-blue/30 hover:bg-school-blue hover:text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-all duration-200">
            See All Activities <ArrowRight size={15} />
          </button>
        </div>

      </div>
    </section>
  );
}
