"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, Mail, Globe, Camera, Search } from "lucide-react";
import { navLinks, schoolInfo } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const toggleDropdown = (label: string) =>
    setActiveDropdown(prev => (prev === label ? null : label));

  /** True when this nav item or any of its children matches the current route */
  const isActive = (link: typeof navLinks[number]) => {
    if (link.href === "/" && pathname === "/") return true;
    if (link.href !== "/" && pathname.startsWith(link.href)) return true;
    if ("children" in link && link.children) {
      return link.children.some(c => pathname.startsWith(c.href));
    }
    return false;
  };

  return (
    <header
      ref={dropdownRef}
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
      style={{
        boxShadow: scrolled
          ? "0 4px 24px rgba(15,32,96,0.22), 0 1px 4px rgba(0,0,0,0.10)"
          : "none",
      }}
    >

      {/* ─────────────────────────────────────────
          ROW 1 — Dark Top Bar
      ───────────────────────────────────────── */}
      <div className="w-full bg-school-darkblue text-white/80 text-xs">
        <div className="container-max flex items-center justify-between px-6 lg:px-16 h-9">
          <span className="hidden sm:block font-medium tracking-wide">
            📍 Palpora, Pattan, Baramulla, J&K
          </span>
          <div className="flex items-center gap-5 ml-auto">
            <span className="hidden md:block text-white/50 text-[11px]">Have Questions?</span>
            <div className="flex items-center gap-3">
              <a href={schoolInfo.socials.facebook} aria-label="Facebook"
                className="hover:text-gold-400 transition-colors duration-200">
                <Globe size={13} />
              </a>
              <a href={schoolInfo.socials.instagram} aria-label="Instagram"
                className="hover:text-gold-400 transition-colors duration-200">
                <Camera size={13} />
              </a>
            </div>
            <div className="w-px h-3.5 bg-white/25" />
            <div className="flex items-center gap-3 text-[11px]">
              <Link href="/login" className="hover:text-gold-400 transition-colors font-medium">
                Log In
              </Link>
              <span className="text-white/25">|</span>
              <Link href="/admissions/process" className="hover:text-gold-400 transition-colors font-medium">
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          ROW 2 — Logo + Contact + Apply Now
      ───────────────────────────────────────── */}
      <div className="w-full bg-white">
        <div className="container-max flex items-center justify-between gap-6 px-6 lg:px-16 py-3">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div
              className="flex-shrink-0 overflow-hidden border-2 border-gold-400 group-hover:border-gold-500 transition-all duration-300"
              style={{ width: 56, height: 56, borderRadius: "50%" }}
            >
              <Image
                src="/images/lbpslogo.jpg"
                alt="LBPS Logo"
                width={56}
                height={56}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div>
              <div className="font-display font-black text-school-darkblue text-[15px] sm:text-[17px] leading-snug">
                Little Buds Public School
              </div>
              <div className="text-gold-600 text-[8px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.2em] uppercase mt-0.5">
                {schoolInfo.tagline}
              </div>
            </div>
          </Link>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+918899199441" className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 flex items-center justify-center border-2 border-school-blue/20 group-hover:bg-school-blue group-hover:border-school-blue transition-all duration-300"
                style={{ borderRadius: "50%" }}
              >
                <Phone size={15} className="text-school-blue group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Call Us Now</div>
                <div className="text-[13px] font-black text-school-darkblue">+91 88991 99441</div>
              </div>
            </a>
            <div className="w-px h-10 bg-slate-200" />
            <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 flex items-center justify-center border-2 border-gold-400/30 group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-300"
                style={{ borderRadius: "50%" }}
              >
                <Mail size={15} className="text-gold-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Enquiry Us</div>
                <div className="text-[13px] font-black text-school-darkblue">{schoolInfo.email}</div>
              </div>
            </a>
          </div>

          {/* Apply Now + Mobile Hamburger */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/admissions/process"
              className="hidden sm:inline-flex items-center bg-gold-500 hover:bg-gold-600 text-white text-[11px] font-black tracking-[0.15em] uppercase px-6 py-3 transition-colors duration-200"
              style={{ borderRadius: 0 }}
            >
              Apply Now
            </Link>
            <button
              className="lg:hidden p-2 text-slate-600 hover:text-school-blue transition-colors"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          ROW 3 — FLOATING NAV BAR
      ───────────────────────────────────────── */}
      <div className="hidden lg:block w-full pt-3" style={{ background: "transparent" }}>
        <div className="container-max px-6 lg:px-10">
          <div
            style={{
              background: "linear-gradient(90deg, #0d1f6e 0%, #1A3FA8 30%, #1e4db0 60%, #0d1f6e 100%)",
              boxShadow: "0 8px 32px rgba(10,20,90,0.55), 0 3px 10px rgba(0,0,0,0.20)",
            }}
          >
            <div className="flex items-center justify-between h-12">

              {/* Nav Links */}
              <div className="flex items-center h-full">
                {navLinks.map((link, idx) => {
                  const active = isActive(link);
                  return (
                    <div 
                      key={link.label} 
                      className="relative group h-full flex items-center"
                      onMouseEnter={() => { if (window.innerWidth >= 1024) setActiveDropdown(link.label); }}
                      onMouseLeave={() => { if (window.innerWidth >= 1024) setActiveDropdown(null); }}
                    >

                      {idx > 0 && (
                        <span className="w-px h-4 bg-white/10 flex-shrink-0" />
                      )}

                      {"children" in link && link.children ? (
                        <>
                          <div
                            className={`relative flex items-center h-full transition-all duration-200 ${
                              activeDropdown === link.label || active
                                ? "bg-white/10"
                                : "hover:bg-white/10"
                            }`}
                          >
                            <Link
                              href={link.href}
                              className={`flex items-center h-full px-3 text-[11px] font-semibold tracking-[0.10em] uppercase transition-colors ${
                                activeDropdown === link.label || active
                                  ? "text-gold-300"
                                  : "text-white/80 hover:text-white"
                              }`}
                            >
                              {link.label}
                            </Link>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                toggleDropdown(link.label);
                              }}
                              className="h-full px-2 flex items-center justify-center text-white/80 hover:text-white"
                            >
                              <ChevronDown
                                size={11}
                                className={`opacity-60 transition-transform duration-200 ${
                                  activeDropdown === link.label ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                            {/* Active/hover underline */}
                            <span
                              className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-gold-400 transition-opacity duration-200 ${
                                active ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                              }`}
                            />
                          </div>

                          <AnimatePresence>
                            {activeDropdown === link.label && (
                              <motion.div
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 4 }}
                                transition={{ duration: 0.15 }}
                                className="absolute top-full left-0 w-56 bg-white py-1.5 z-50"
                                style={{
                                  boxShadow: "0 16px 48px rgba(15,32,96,0.22)",
                                  borderTop: "3px solid #F5A623",
                                }}
                              >
                                {link.children.map(child => {
                                  const childActive = pathname === child.href || pathname.startsWith(child.href + "/");
                                  return (
                                    <Link
                                      key={child.label}
                                      href={child.href}
                                      onClick={() => setActiveDropdown(null)}
                                      className={`flex items-center gap-2.5 px-4 py-2.5 text-[12.5px] transition-all duration-150 group/item border-l-[3px] ${
                                        childActive
                                          ? "text-school-blue bg-blue-50 border-gold-400 font-semibold"
                                          : "text-slate-600 hover:text-school-blue hover:bg-blue-50 border-transparent hover:border-gold-400"
                                      }`}
                                    >
                                      <span className={`w-1 h-1 rounded-full flex-shrink-0 transition-colors ${childActive ? "bg-gold-500" : "bg-gold-400/50 group-hover/item:bg-gold-500"}`} />
                                      {child.label}
                                    </Link>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={link.href}
                          className={`relative flex items-center px-4 h-full text-[11px] font-semibold tracking-[0.10em] uppercase transition-all duration-200 ${
                            active
                              ? "text-gold-300 bg-white/10"
                              : "text-white/80 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          {link.label}
                          <span
                            className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-gold-400 transition-opacity duration-200 ${
                              active ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                            }`}
                          />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Search */}
              <button className="flex items-center justify-center text-white/50 hover:text-gold-300 transition-colors duration-200 w-12 h-12 border-l border-white/10 hover:bg-white/10">
                <Search size={15} />
              </button>

            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────
          MOBILE DRAWER
      ───────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-xl"
          >
            <div className="px-4 py-4 space-y-0.5">
              {/* ── Sidebar logo header ── */}
              <div className="flex items-center gap-3 px-2 pb-4 mb-2 border-b border-slate-100">
                <Image
                  src="/images/lbpslogo.jpg"
                  alt="LBPS Logo"
                  width={42}
                  height={42}
                  className="rounded-full border-2 border-gold-400/50 object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-school-darkblue font-black text-sm leading-tight">Little Buds Public School</p>
                  <p className="text-gold-500 text-[10px] font-semibold tracking-wider uppercase">For a Prosperous Future</p>
                </div>
              </div>
              {navLinks.map(link => (
                <div key={link.label}>
                  {"children" in link && link.children ? (
                    <>
                      <div
                        className={`flex items-center justify-between w-full transition-colors border-b border-slate-100 ${
                          isActive(link)
                            ? "bg-blue-50"
                            : "hover:bg-blue-50/60"
                        }`}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 px-4 py-3 text-[13px] font-semibold ${
                            isActive(link) ? "text-school-blue" : "text-slate-700 hover:text-school-blue"
                          }`}
                        >
                          {link.label}
                        </Link>
                        <button
                          onClick={() => toggleDropdown(link.label)}
                          className="px-4 py-3 flex items-center justify-center border-l border-slate-100/50"
                        >
                          <ChevronDown
                            size={13}
                            className={`text-slate-400 transition-transform duration-200 ${
                              activeDropdown === link.label ? "rotate-180 text-school-blue" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <AnimatePresence>
                        {activeDropdown === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-slate-50"
                          >
                            {link.children.map(c => {
                              const childActive = pathname === c.href || pathname.startsWith(c.href + "/");
                              return (
                                <Link
                                  key={c.label}
                                  href={c.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={`block pl-8 pr-4 py-2.5 text-[12.5px] border-l-2 ml-4 my-0.5 transition-colors ${
                                    childActive
                                      ? "text-school-blue border-gold-400 font-semibold"
                                      : "text-slate-500 hover:text-school-blue border-gold-300"
                                  }`}
                                >
                                  {c.label}
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 text-[13px] font-semibold transition-colors border-b border-slate-100 ${
                        isActive(link)
                          ? "text-school-blue bg-blue-50"
                          : "text-slate-700 hover:text-school-blue hover:bg-blue-50/60"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 pb-1">
                <Link
                  href="/admissions/process"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center bg-gold-500 hover:bg-gold-600 text-white text-sm font-bold tracking-wider uppercase py-3 transition-colors"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
