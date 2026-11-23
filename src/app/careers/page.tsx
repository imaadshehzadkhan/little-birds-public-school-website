"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Clock, Calendar, CheckCircle2, ChevronRight, User, Mail, Phone, FileText } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type Job = {
  id: number;
  title: string;
  department: string;
  job_type: string;
  description: string;
  requirements: string;
  last_date: string | null;
  created_at: string;
};

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Application Form State
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/api/careers.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setJobs(data.data);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedJob) return;
    setSubmitting(true);
    setError("");

    // We submit this to the contacts API, so the admin sees it in the Messages dashboard
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: `[JOB APPLICATION] - ${selectedJob.title}`,
      message: `Applying for: ${selectedJob.title}\nDepartment: ${selectedJob.department}\n\nApplicant Cover Letter / Message:\n${formData.message}`
    };

    try {
      const res = await fetch(`${API_BASE}/api/contacts.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setSelectedJob(null);
          setFormData({ name: "", email: "", phone: "", message: "" });
        }, 3000);
      } else {
        setError(data.error || "Failed to submit application");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Careers at LBPS
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Join our team of dedicated educators and professionals in shaping the future.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Content */}
      <section className="container-max px-6 max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Job Listings */}
          <div className="w-full lg:w-2/3">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Briefcase className="text-school-blue" /> Current Openings
            </h2>
            
            {loading ? (
              <div className="flex justify-center items-center py-20 bg-white rounded-2xl border border-slate-200">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-school-blue"></div>
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center bg-white rounded-2xl p-12 border border-slate-200">
                <Briefcase className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-700">No Open Positions</h3>
                <p className="text-slate-500 mt-2">We are not currently hiring, but check back soon!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <div 
                    key={job.id} 
                    className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                      selectedJob?.id === job.id ? "border-school-blue shadow-md ring-1 ring-school-blue" : "border-slate-200 hover:border-school-blue/50"
                    }`}
                  >
                    <div 
                      className="p-6 cursor-pointer"
                      onClick={() => setSelectedJob(job.id === selectedJob?.id ? null : job)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-slate-800">{job.title}</h3>
                        <span className="bg-blue-50 text-school-blue text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ml-4">
                          {job.job_type}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 mb-4">
                        {job.department && (
                          <span className="flex items-center gap-1.5"><MapPin size={14}/> {job.department}</span>
                        )}
                        {job.last_date && (
                          <span className="flex items-center gap-1.5 text-red-500"><Calendar size={14}/> Apply by {new Date(job.last_date).toLocaleDateString()}</span>
                        )}
                        <span className="flex items-center gap-1.5"><Clock size={14}/> Posted {new Date(job.created_at).toLocaleDateString()}</span>
                      </div>

                      <div className="text-sm font-bold text-school-blue flex items-center group">
                        {selectedJob?.id === job.id ? "Close Details" : "View Details & Apply"}
                        <ChevronRight size={16} className={`ml-1 transition-transform ${selectedJob?.id === job.id ? "rotate-90" : "group-hover:translate-x-1"}`} />
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence>
                      {selectedJob?.id === job.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-slate-100 bg-slate-50/50"
                        >
                          <div className="p-6 space-y-6 text-sm text-slate-700">
                            <div>
                              <h4 className="font-bold text-slate-800 mb-2">Job Description</h4>
                              <p className="whitespace-pre-wrap leading-relaxed">{job.description}</p>
                            </div>
                            {job.requirements && (
                              <div>
                                <h4 className="font-bold text-slate-800 mb-2">Requirements</h4>
                                <p className="whitespace-pre-wrap leading-relaxed">{job.requirements}</p>
                              </div>
                            )}
                            
                            {/* Mobile Apply Button (scrolls to form) */}
                            <div className="lg:hidden pt-4">
                              <button 
                                onClick={() => {
                                  document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="w-full bg-school-blue hover:bg-school-darkblue text-white py-3 rounded-lg font-bold transition-colors"
                              >
                                Apply for this Position
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Application Form Sidebar */}
          <div className="w-full lg:w-1/3" id="application-form">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm sticky top-24 overflow-hidden">
              <div className="bg-school-darkblue p-5 text-white">
                <h3 className="font-bold text-lg">Submit Application</h3>
                <p className="text-blue-200 text-xs mt-1">
                  {selectedJob ? `Applying for: ${selectedJob.title}` : "Select a job opening first to apply"}
                </p>
              </div>
              
              <div className="p-6">
                {!selectedJob ? (
                  <div className="text-center py-10 text-slate-400">
                    <Briefcase className="mx-auto h-8 w-8 mb-3 opacity-50" />
                    <p className="text-sm">Please select a job from the list to start your application.</p>
                  </div>
                ) : submitted ? (
                  <div className="text-center py-10 text-green-600">
                    <CheckCircle2 className="mx-auto h-12 w-12 mb-3" />
                    <h4 className="font-bold text-lg">Application Sent!</h4>
                    <p className="text-sm text-slate-500 mt-2">We will review your profile and get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <div className="p-3 bg-red-50 text-red-600 text-xs rounded-lg">{error}</div>}
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1 uppercase">Full Name</label>
                      <div className="relative">
                        <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue" placeholder="John Doe" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1 uppercase">Email Address</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue" placeholder="john@example.com" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1 uppercase">Phone Number</label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue" placeholder="+91 9876543210" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1 uppercase">Cover Letter / Message</label>
                      <div className="relative">
                        <FileText size={16} className="absolute left-3 top-3 text-slate-400" />
                        <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue resize-none" placeholder="Briefly describe why you are a good fit... (You can paste a link to your resume here)" />
                      </div>
                    </div>

                    <button disabled={submitting} type="submit" className="w-full bg-gold-500 hover:bg-gold-600 text-school-darkblue py-3 rounded-lg font-bold transition-colors disabled:opacity-70 mt-2">
                      {submitting ? "Sending..." : "Submit Application"}
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-2">
                      You can paste a Google Drive link to your resume in the message box.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </section>

    </main>
  );
}
