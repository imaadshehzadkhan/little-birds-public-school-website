"use client";
import Testimonials from "@/components/sections/Testimonials";

export default function ParentStudentSpeakPage() {
  return (
    <main className="pt-navbar min-h-screen bg-slate-50 pb-20">
      
      {/* Page Header */}
      <section className="pt-16 pb-8 text-center px-6">
        <h1 className="text-3xl md:text-4xl font-display font-black text-school-darkblue mb-4">
          Parent & Student Speak
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-base">
          Hear directly from our community about their experiences and journey with Little Buds Public School.
        </p>
        <div className="w-16 h-1 bg-school-blue mx-auto mt-6 rounded-full" />
      </section>

      {/* Render the testimonials component from the home page */}
      <Testimonials />

    </main>
  );
}
