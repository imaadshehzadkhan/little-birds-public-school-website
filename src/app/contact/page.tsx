"use client";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/contacts.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setError("Network error. Could not connect to server.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-12 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Contact Us
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Have a question? We are here to help. Reach out to us using the form below or visit our campus.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Content */}
      <section className="container-max px-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Contact Info Sidebar */}
          <div className="w-full lg:w-1/3 bg-school-darkblue p-8 lg:p-12 text-white flex flex-col relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-school-blue rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-school-blue rounded-full blur-3xl opacity-20 -ml-20 -mb-20"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 font-display">Get in Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-school-blue/20 p-3 rounded-full shrink-0">
                    <MapPin className="text-gold-400" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-slate-100">Our Campus</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Little Buds Public School<br />
                      Palpora, Pattan,<br />
                      Baramulla, J&K
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-school-blue/20 p-3 rounded-full shrink-0">
                    <Phone className="text-gold-400" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-slate-100">Call Us</h4>
                    <p className="text-slate-300 text-sm">
                      +91 88991 99441
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-school-blue/20 p-3 rounded-full shrink-0">
                    <Mail className="text-gold-400" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-slate-100">Email</h4>
                    <p className="text-slate-300 text-sm">
                      info@lbps.edu.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-school-blue/20 p-3 rounded-full shrink-0">
                    <Clock className="text-gold-400" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-slate-100">Office Hours</h4>
                    <p className="text-slate-300 text-sm">
                      Monday - Saturday<br />
                      09:00 AM - 03:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Area */}
          <div className="w-full lg:w-2/3 p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-school-darkblue mb-6">Send us a Message</h3>
            
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="bg-green-50 p-4 rounded-full mb-4">
                  <CheckCircle2 className="text-green-500 h-16 w-16" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800 mb-2">Message Sent!</h4>
                <p className="text-slate-500 max-w-md">
                  Thank you for reaching out to us. We have received your message and will get back to you shortly.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-school-blue font-semibold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
                {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold">{error}</div>}

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number *</label>
                    <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue transition-all" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Email Address</label>
                    <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue transition-all" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Subject *</label>
                    <input required type="text" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue transition-all" placeholder="Admission Inquiry" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Message *</label>
                  <textarea required rows={5} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-school-blue focus:ring-1 focus:ring-school-blue transition-all resize-none" placeholder="How can we help you today?" />
                </div>

                <button disabled={submitting} type="submit" className="w-full md:w-auto bg-school-blue hover:bg-school-darkblue text-white px-8 py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                  {submitting ? "Sending Message..." : <><Send size={18} /> Send Message</>}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </main>
  );
}
