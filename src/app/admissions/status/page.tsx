"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle2, Clock, XCircle, FileText, Phone, Mail } from "lucide-react";

type StatusType = "approved" | "pending" | "rejected" | null;

export default function ApplicationStatusPage() {
  const [applicationId, setApplicationId] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<StatusType>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(false);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
      // Demo: show pending for any input
      setStatus("pending");
    }, 1500);
  };

  const statusConfig = {
    approved: {
      icon: <CheckCircle2 size={48} className="text-green-500" />,
      bg: "bg-green-50",
      border: "border-green-200",
      badge: "bg-green-100 text-green-700",
      label: "Application Approved",
      message: "Congratulations! Your child's admission application has been approved. Please visit the school office with the required documents for final enrollment.",
    },
    pending: {
      icon: <Clock size={48} className="text-amber-500" />,
      bg: "bg-amber-50",
      border: "border-amber-200",
      badge: "bg-amber-100 text-amber-700",
      label: "Application Under Review",
      message: "Your application is currently being reviewed by our admissions committee. We will notify you within 3–5 working days via phone and email.",
    },
    rejected: {
      icon: <XCircle size={48} className="text-red-400" />,
      bg: "bg-red-50",
      border: "border-red-200",
      badge: "bg-red-100 text-red-700",
      label: "Application Not Accepted",
      message: "We regret to inform you that we are unable to offer admission at this time. Please contact our admissions office for more information.",
    },
  };

  return (
    <main className="pt-navbar min-h-screen bg-slate-50">

      {/* ── Header ── */}
      <div className="bg-school-darkblue py-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold-500/10 blur-[100px]" />
        </div>
        <div className="relative z-10">
          <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-gold-400 bg-gold-400/10 border border-gold-400/20 px-4 py-1.5 rounded-full mb-4">
            Admissions 2025–26
          </span>
          <h1 className="text-3xl md:text-4xl font-display font-black text-white mb-2">
            Application <span className="text-gold-400">Status</span>
          </h1>
          <p className="text-blue-200/70 text-sm max-w-md mx-auto">
            Enter your application ID or registered phone number to check your admission status.
          </p>
        </div>
      </div>

      {/* ── Search Card ── */}
      <div className="py-12 px-4">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <FileText size={20} className="text-school-blue" />
              </div>
              <div>
                <h2 className="font-display font-bold text-school-darkblue text-lg">Track Your Application</h2>
                <p className="text-slate-400 text-xs">Enter your details below</p>
              </div>
            </div>

            <form onSubmit={handleCheck} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Application ID
                </label>
                <input
                  value={applicationId}
                  onChange={e => setApplicationId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-school-blue/30 focus:border-school-blue transition-all"
                  placeholder="e.g. LBPS-2025-0001"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-100" />
                <span className="text-slate-400 text-xs font-semibold">OR</span>
                <div className="flex-1 h-px bg-slate-100" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Registered Phone Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-school-blue/30 focus:border-school-blue transition-all"
                  placeholder="10-digit phone number"
                  maxLength={10}
                />
              </div>

              <button
                type="submit"
                disabled={loading || !phone}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, #1A3FA8, #0d1f6e)" }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Checking...
                  </span>
                ) : (
                  <>
                    <Search size={15} /> Check Status
                  </>
                )}
              </button>
            </form>
          </div>

          {/* ── Status Result ── */}
          {searched && status && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`rounded-3xl border p-8 text-center ${statusConfig[status].bg} ${statusConfig[status].border}`}
            >
              <div className="flex justify-center mb-4">
                {statusConfig[status].icon}
              </div>
              <span className={`inline-block text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-4 ${statusConfig[status].badge}`}>
                {statusConfig[status].label}
              </span>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {statusConfig[status].message}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="tel:+918899199441"
                  className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <Phone size={14} className="text-school-blue" /> +91 88991 99441
                </a>
                <a
                  href="mailto:lbpspalpora@gmail.com"
                  className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <Mail size={14} className="text-gold-500" /> Email Us
                </a>
              </div>
            </motion.div>
          )}

          {/* Note */}
          <p className="text-center text-slate-400 text-xs mt-6">
            Applied recently? It may take 24–48 hours for your status to appear. Contact us at{" "}
            <a href="tel:+918899199441" className="text-school-blue font-semibold">+91 88991 99441</a> for help.
          </p>
        </div>
      </div>
    </main>
  );
}
