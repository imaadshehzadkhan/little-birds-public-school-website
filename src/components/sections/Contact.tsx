"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { schoolInfo } from "@/lib/data";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/contacts.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setError("Network error. Could not connect to server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-school-lightbg">
      <div className="container-max">
        <SectionTitle
          tag="Contact Us"
          title="Get in"
          highlight="Touch"
          subtitle="We are always happy to hear from parents, students, and the community. Reach out to us anytime."
        />

        <div className="grid lg:grid-cols-2 gap-12">

          {/* ── Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-card border border-blue-50">
              {sent ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <CheckCircle size={40} className="text-green-600" />
                  </div>
                  <h3 className="font-display font-bold text-primary-900 text-2xl mb-2">Message Sent!</h3>
                  <p className="text-slate-500">Thank you for contacting LBPS. We will get back to you within 24 hours.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 btn-primary"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-display font-bold text-primary-900 text-xl mb-6">
                    Send Us a Message
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm font-semibold">{error}</div>}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
                        <input
                          type="text" name="name" required
                          value={form.name} onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
                        <input
                          type="tel" name="phone"
                          value={form.phone} onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address *</label>
                      <input
                        type="email" name="email" required
                        value={form.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Subject</label>
                      <select
                        name="subject" value={form.subject} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition bg-white"
                      >
                        <option value="">Select a subject</option>
                        <option>Admission Enquiry</option>
                        <option>Fee Structure</option>
                        <option>Academic Query</option>
                        <option>General Enquiry</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message *</label>
                      <textarea
                        name="message" required rows={4}
                        value={form.message} onChange={handleChange}
                        placeholder="Write your message here..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition resize-none"
                      />
                    </div>
                    <button disabled={submitting} type="submit" className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70">
                      {submitting ? "Sending..." : <><Send size={18} /> Send Message</>}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>

          {/* ── Map + Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-card border border-blue-50 h-64 relative">
              <iframe
                src={schoolInfo.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="LBPS Location Map"
              />
              {/* Open in Google Maps button */}
              <a
                href="https://maps.app.goo.gl/xupXZJVWmWshQy6P7"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 bg-white text-primary-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md hover:bg-gold-500 hover:text-white transition-all duration-200 flex items-center gap-1.5"
              >
                <MapPin size={12} /> Open in Maps
              </a>
            </div>

            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: MapPin,
                  title: "Our Address",
                  value: schoolInfo.address,
                  color: "bg-primary-50 text-primary-700",
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  value: "+91 88991 99441",
                  color: "bg-gold-50 text-gold-700",
                  href: "tel:+918899199441",
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  value: schoolInfo.email,
                  color: "bg-accent-50 text-accent-700",
                  href: `mailto:${schoolInfo.email}`,
                },
                {
                  icon: Clock,
                  title: "School Hours",
                  value: "Mon–Fri: 8AM–2:30PM\nSat: 8AM–12:30PM",
                  color: "bg-green-50 text-green-700",
                },
              ].map(({ icon: Icon, title, value, color, href }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl p-5 shadow-card border border-slate-50 flex gap-4"
                >
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">{title}</p>
                    {href ? (
                      <a href={href} className="text-sm text-primary-800 font-semibold hover:text-gold-600 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-700 font-semibold whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
