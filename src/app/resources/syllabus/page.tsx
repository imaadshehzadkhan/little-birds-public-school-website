"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Page() {
  return (
    <div className="pt-navbar min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="text-center max-w-2xl bg-white p-12 rounded-3xl shadow-card border border-slate-100">
        <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-school-blue bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">
          Coming Soon
        </span>
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Syllabus Downloads
        </h1>
        <p className="text-slate-500 mb-8">
          This page is currently under construction. We are working hard to bring you the best experience. Check back later!
        </p>
        <Link 
          href="/"
          className="inline-flex items-center gap-2 bg-school-blue hover:bg-school-darkblue text-white font-semibold px-6 py-3 rounded-xl transition-colors"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
