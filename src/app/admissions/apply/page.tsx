"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

type Step1 = { studentName: string; dob: string; gender: string; classApplying: string; previousSchool: string };
type Step2 = { fatherName: string; motherName: string; phone: string; email: string };
type Step3 = { address: string };

const inputCls = "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-school-blue/25 focus:border-school-blue transition-all bg-white hover:border-slate-300";
const labelCls = "block text-xs font-bold text-slate-600 mb-1";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ApplyOnlinePage() {
  const [current, setCurrent] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [s1, setS1] = useState<Step1>({ studentName: "", dob: "", gender: "", classApplying: "", previousSchool: "" });
  const [s2, setS2] = useState<Step2>({ fatherName: "", motherName: "", phone: "", email: "" });
  const [s3, setS3] = useState<Step3>({ address: "" });

  useEffect(() => {
    const isSubmitted = localStorage.getItem("lbps_app_submitted");
    const name = localStorage.getItem("lbps_app_student_name");
    if (isSubmitted === "true" && name) {
      setSubmitted(true);
      setS1(p => ({ ...p, studentName: name }));
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch(`${API_BASE}/api/applications.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: s1.studentName,
          dob: s1.dob,
          gender: s1.gender,
          classApplying: s1.classApplying,
          previousSchool: s1.previousSchool,
          fatherName: s2.fatherName,
          motherName: s2.motherName,
          phone: s2.phone,
          email: s2.email,
          address: s3.address,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        localStorage.setItem("lbps_app_submitted", "true");
        localStorage.setItem("lbps_app_student_name", s1.studentName);
      } else {
        setSubmitError(data.error || 'Submission failed. Please try again.');
      }
    } catch {
      setSubmitError('Could not connect to server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <main className="pt-navbar min-h-[90vh] bg-slate-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 max-w-sm w-full text-center"
        >
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-green-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Application Received</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Thank you! Your admission application for <strong>{s1.studentName}</strong> has been successfully submitted. We will contact you shortly.
          </p>
          <div className="flex flex-col gap-3">
            <a href="/admissions/status"
              className="inline-flex items-center justify-center gap-2 bg-school-blue hover:bg-school-darkblue text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all w-full">
              Check Status
            </a>
            <button 
              onClick={() => {
                localStorage.removeItem("lbps_app_submitted");
                localStorage.removeItem("lbps_app_student_name");
                setSubmitted(false);
                setCurrent(1);
                setS1({ studentName: "", dob: "", gender: "", classApplying: "", previousSchool: "" });
                setS2({ fatherName: "", motherName: "", phone: "", email: "" });
                setS3({ address: "" });
              }}
              className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all w-full"
            >
              Submit Another Application
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="pt-navbar min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Progress Header */}
        <div className="bg-white border-b border-slate-100 px-8 pt-8 pb-6">
          <div className="relative flex justify-between items-center max-w-md mx-auto">
            {/* Background Track */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 z-0" />
            
            {/* Active Track */}
            <div className="absolute top-1/2 left-0 h-1 -translate-y-1/2 z-0 transition-all duration-500"
                 style={{ width: current === 1 ? "0%" : current === 2 ? "50%" : "100%", background: "#1A3FA8" }} />
                 
            {[1, 2, 3].map(step => {
              const active = current === step;
              const done = current > step;
              return (
                <div key={step} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    done ? "bg-school-blue text-white" : active ? "bg-school-darkblue text-white ring-4 ring-blue-50" : "bg-slate-100 text-slate-400"
                  }`}>
                    {done ? "✓" : step}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-800">
              {current === 1 ? "Student Information" : current === 2 ? "Parent Information" : "Contact Details"}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {current === 1 ? "Please provide basic details about the student" : current === 2 ? "Please provide parent/guardian details" : "Please provide your residential address"}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">

              {/* STEP 1 */}
              {current === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Student Full Name *</label>
                      <input required value={s1.studentName} onChange={e => setS1(p => ({ ...p, studentName: e.target.value }))} className={inputCls} placeholder="Enter full name" />
                    </div>
                    <div>
                      <label className={labelCls}>Date of Birth *</label>
                      <input type="date" required value={s1.dob} onChange={e => setS1(p => ({ ...p, dob: e.target.value }))} className={inputCls} />
                    </div>
                    <div>
                      <label className={labelCls}>Gender *</label>
                      <select required value={s1.gender} onChange={e => setS1(p => ({ ...p, gender: e.target.value }))} className={inputCls}>
                        <option value="">Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Class Applying For *</label>
                      <select required value={s1.classApplying} onChange={e => setS1(p => ({ ...p, classApplying: e.target.value }))} className={inputCls}>
                        <option value="">Select class</option>
                        {["Pre-Primary", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Previous School <span className="font-normal text-slate-400">(Optional)</span></label>
                      <input value={s1.previousSchool} onChange={e => setS1(p => ({ ...p, previousSchool: e.target.value }))} className={inputCls} placeholder="School name" />
                    </div>
                  </div>
                  
                  <div className="pt-4 flex justify-between">
                    <button type="button" disabled className="px-5 py-2 text-sm font-medium text-slate-300 cursor-not-allowed">Previous</button>
                    <button type="button" onClick={() => setCurrent(2)} disabled={!s1.studentName || !s1.dob || !s1.gender || !s1.classApplying}
                      className="px-6 py-2 bg-school-blue hover:bg-school-darkblue text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50">Next Step</button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2 */}
              {current === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Father&apos;s Full Name *</label>
                      <input required value={s2.fatherName} onChange={e => setS2(p => ({ ...p, fatherName: e.target.value }))} className={inputCls} placeholder="Father's name" />
                    </div>
                    <div>
                      <label className={labelCls}>Mother&apos;s Full Name</label>
                      <input value={s2.motherName} onChange={e => setS2(p => ({ ...p, motherName: e.target.value }))} className={inputCls} placeholder="Mother's name" />
                    </div>
                    <div>
                      <label className={labelCls}>Phone Number *</label>
                      <input type="tel" required value={s2.phone} onChange={e => setS2(p => ({ ...p, phone: e.target.value }))} className={inputCls} placeholder="10-digit number" maxLength={10} />
                    </div>
                    <div>
                      <label className={labelCls}>Email Address *</label>
                      <input type="email" required value={s2.email} onChange={e => setS2(p => ({ ...p, email: e.target.value }))} className={inputCls} placeholder="Email address" />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button type="button" onClick={() => setCurrent(1)} className="px-5 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">Previous</button>
                    <button type="button" onClick={() => setCurrent(3)} disabled={!s2.fatherName || !s2.phone || !s2.email}
                      className="px-6 py-2 bg-school-blue hover:bg-school-darkblue text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50">Next Step</button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3 */}
              {current === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="space-y-4">
                  <div>
                    <label className={labelCls}>Full Address *</label>
                    <textarea required rows={3} value={s3.address} onChange={e => setS3({ address: e.target.value })} className={inputCls + " resize-none"} placeholder="Enter complete residential address" />
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 mt-2">
                    <h4 className="text-xs font-bold text-slate-800 mb-3 uppercase tracking-wider">Summary</h4>
                    <div className="grid grid-cols-2 gap-y-2 text-sm">
                      <div><span className="text-slate-500">Name:</span> <span className="font-medium text-slate-800">{s1.studentName}</span></div>
                      <div><span className="text-slate-500">Class:</span> <span className="font-medium text-slate-800">{s1.classApplying}</span></div>
                      <div><span className="text-slate-500">Father:</span> <span className="font-medium text-slate-800">{s2.fatherName}</span></div>
                      <div><span className="text-slate-500">Phone:</span> <span className="font-medium text-slate-800">{s2.phone}</span></div>
                    </div>
                  </div>

                    {submitError && <p className="text-red-500 text-xs mt-2">{submitError}</p>}
                    <div className="pt-4 flex justify-between">
                      <button type="button" onClick={() => setCurrent(2)} className="px-5 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">Previous</button>
                      <button type="submit" disabled={!s3.address || submitting}
                        className="px-6 py-2 bg-school-blue hover:bg-school-darkblue text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50">
                        {submitting ? 'Submitting...' : 'Submit Application'}
                      </button>
                    </div>
                </motion.div>
              )}

            </AnimatePresence>
          </form>
        </div>
      </div>
    </main>
  );
}
