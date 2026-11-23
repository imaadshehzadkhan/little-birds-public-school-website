"use client";
import Link from "next/link";
import Image from "next/image";
import { Globe, Share2, MessageCircle, Play, MapPin, Mail, Phone, ArrowRight, Heart, ChevronRight } from "lucide-react";
import { schoolInfo, notices } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-white">

      {/* ── CTA Banner ── */}
      <div
        className="relative overflow-hidden py-14 px-4"
        style={{
          background: "linear-gradient(135deg, #0F2060 0%, #1A3FA8 40%, #0d1f6e 100%)",
        }}
      >
        {/* Decorative gold ring */}
        <div
          className="absolute -right-16 -top-16 w-72 h-72 rounded-full border-[40px] border-gold-500/10 pointer-events-none"
        />
        <div
          className="absolute right-40 bottom-0 w-40 h-40 rounded-full border-[20px] border-gold-500/5 pointer-events-none"
        />

        <div className="container-max flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">Admissions Open 2026–27</p>
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white leading-tight">
              Ready to Join the <span className="text-gold-400">LBPS Family?</span>
            </h3>
            <p className="text-blue-200 mt-2 text-sm">
              Limited seats available. Secure your child's future today.
            </p>
          </div>
          <Link
            href="#admission-process"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-gold hover:-translate-y-0.5 text-sm tracking-wide"
          >
            Apply Now <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* ── Main Footer Body ── */}
      <div className="section-padding border-t border-primary-800/60">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 – Real Logo + About */}
          <div className="lg:col-span-1">
            <Link href="#home" className="flex items-center gap-3 group mb-5">
              {/* Real school logo */}
              <div
                className="flex-shrink-0 overflow-hidden border-2 border-gold-400/70 group-hover:border-gold-400 transition-all duration-300"
                style={{ width: 60, height: 60, borderRadius: "50%" }}
              >
                <Image
                  src="/images/lbpslogo.jpg"
                  alt="LBPS Logo"
                  width={60}
                  height={60}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-display font-black text-white text-[15px] leading-snug">
                  Little Buds Public School
                </div>
                <div className="text-gold-400 text-[10px] font-bold tracking-[0.2em] uppercase">
                  {schoolInfo.tagline}
                </div>
              </div>
            </Link>

            <p className="text-blue-200/80 text-sm leading-relaxed mb-6">
              Committed to nurturing young minds and building bright futures through quality education, values, and holistic development in the heart of Pattan, J&amp;K.
            </p>

            {/* Social Icons */}
            <div className="flex gap-2">
              {[
                { Icon: Globe,         href: schoolInfo.socials.facebook,  label: "Facebook"  },
                { Icon: Share2,        href: schoolInfo.socials.twitter,   label: "Twitter"   },
                { Icon: MessageCircle, href: schoolInfo.socials.instagram, label: "Instagram" },
                { Icon: Play,          href: schoolInfo.socials.youtube,   label: "YouTube"   },
              ].map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-800 text-blue-300 hover:bg-gold-500 hover:text-white transition-all duration-200 hover:scale-110 border border-primary-700/50"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-6 pb-2 border-b border-primary-800 flex items-center gap-2">
              <span className="w-1 h-4 bg-gold-500 rounded-full inline-block" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "About Us", "Admissions", "Gallery", "Notices", "Contact"].map(item => (
                <li key={item}>
                  <Link
                    href={item === "Admissions" ? "/admissions/process" : item === "Home" ? "/" : `/#${item.toLowerCase().replace(" ", "-")}`}
                    className="flex items-center gap-2 text-sm text-blue-200/80 hover:text-gold-400 transition-colors group"
                  >
                    <ChevronRight size={13} className="text-gold-500/60 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Programs */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-6 pb-2 border-b border-primary-800 flex items-center gap-2">
              <span className="w-1 h-4 bg-gold-500 rounded-full inline-block" />
              Our Programs
            </h4>
            <ul className="space-y-3">
              {[
                "Pre-Primary (Nursery–KG)",
                "Primary (Class 1–5)",
                "Middle School (6–8)",
                "Senior Secondary (9–10)",
                "Science & Maths Club",
                "Sports Academy",
              ].map(item => (
                <li key={item}>
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-sm text-blue-200/80 hover:text-gold-400 transition-colors group"
                  >
                    <ChevronRight size={13} className="text-gold-500/60 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-6 pb-2 border-b border-primary-800 flex items-center gap-2">
              <span className="w-1 h-4 bg-gold-500 rounded-full inline-block" />
              Contact Us
            </h4>
            <ul className="space-y-4 mb-6">
              <li className="flex gap-3 text-sm text-blue-200/80">
                <div className="w-8 h-8 rounded-lg bg-primary-800 border border-primary-700/50 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-gold-400" />
                </div>
                <span className="pt-1 leading-relaxed">{schoolInfo.address}</span>
              </li>
              <li>
                <a href={`mailto:${schoolInfo.email}`} className="flex gap-3 text-sm text-blue-200/80 hover:text-gold-400 transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-primary-800 border border-primary-700/50 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                    <Mail size={14} className="text-gold-400" />
                  </div>
                  <span className="pt-1">{schoolInfo.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${schoolInfo.phone}`} className="flex gap-3 text-sm text-blue-200/80 hover:text-gold-400 transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-primary-800 border border-primary-700/50 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/20 transition-colors">
                    <Phone size={14} className="text-gold-400" />
                  </div>
                  <span className="pt-1">{schoolInfo.phone}</span>
                </a>
              </li>
            </ul>

            {/* Latest Notice card */}
            <div className="p-3.5 bg-primary-800/80 rounded-xl border border-primary-700/60">
              <p className="text-xs text-gold-400 font-bold mb-1.5 flex items-center gap-1">
                📢 Latest Notice
              </p>
              <p className="text-xs text-blue-200/80 leading-relaxed">
                {notices[0].title}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-primary-800/60 py-5 px-4">
        <div className="container-max flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-blue-300/60">
          <p>
            © {new Date().getFullYear()} Little Buds Public School, Palpora, Pattan, Baramulla, J&amp;K. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Designed &amp; Developed with{" "}
            <Heart size={11} className="text-accent-500 fill-accent-500" />
            {" "}by{" "}
            <span className="text-gold-400 font-semibold">ADTS Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
