"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionTitleProps {
  tag?:    string;
  title:   string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  light?:  boolean;
  children?: ReactNode;
}

export default function SectionTitle({
  tag,
  title,
  highlight,
  subtitle,
  center = true,
  light = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-14 ${center ? "text-center" : "text-left"}`}>
      {tag && (
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="inline-block px-4 py-1.5 bg-gold-100 text-gold-700 text-xs font-bold tracking-[0.15em] uppercase rounded-full mb-4 border border-gold-200"
        >
          {tag}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`font-display font-bold leading-tight ${
          light ? "text-white" : "text-primary-900"
        } text-3xl md:text-4xl lg:text-5xl`}
      >
        {title}{" "}
        {highlight && (
          <span className="gradient-text-gold">{highlight}</span>
        )}
      </motion.h2>

      {/* Gold underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className={`mt-4 h-1 w-16 bg-gradient-to-r from-gold-500 to-gold-300 rounded-full ${
          center ? "mx-auto" : ""
        }`}
        style={{ transformOrigin: center ? "center" : "left" }}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={`mt-5 max-w-2xl ${center ? "mx-auto" : ""} text-base md:text-lg leading-relaxed ${
            light ? "text-blue-100" : "text-slate-600"
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
