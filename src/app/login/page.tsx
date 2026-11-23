"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function Page() {
  return (
    <div className="pt-navbar min-h-screen flex items-center justify-center p-6"
      style={{ background: "linear-gradient(135deg, #0d1a50 0%, #0F2060 60%, #091540 100%)" }}
    >
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-10 shadow-2xl text-center">

        {/* Logo */}
        <div className="flex justify-center mb-5">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gold-400/40 shadow-lg">
            <Image
              src="/images/lbpslogo.jpg"
              alt="Little Buds Public School Logo"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* School name */}
        <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-1">Little Buds Public School</p>
        <h1 className="text-3xl font-black text-white mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Student Portal
        </h1>
        <p className="text-white/50 text-sm mb-8">Login to access your dashboard</p>

        {/* Coming soon badge */}
        <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-amber-400 bg-amber-400/10 border border-amber-400/25 px-4 py-1.5 rounded-full mb-6">
          Coming Soon
        </span>

        <p className="text-white/40 text-sm mb-8">
          We are working hard to bring you the best experience. Check back soon!
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 font-bold text-sm px-7 py-3 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, #F5A623 0%, #d97c10 100%)", color: "#fff" }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
