"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ClipboardList, UserCheck, FileText, CalendarCheck, ChevronRight } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const steps = [
  { icon: <FileText size={28} className="text-accent" />, step: "01", title: "Submit Enquiry", desc: "Complete the online enquiry form or visit our admissions office. Our team will reach out within 24 hours to discuss your child's needs and arrange a school tour." },
  { icon: <ClipboardList size={28} className="text-accent" />, step: "02", title: "Complete Application", desc: "Download and complete the full application form. Attach academic transcripts from the last two years, birth certificate, and passport photograph." },
  { icon: <UserCheck size={28} className="text-accent" />, step: "03", title: "Assessment & Interview", desc: "Your child will sit a brief age-appropriate entrance assessment, followed by a warm, informal interview with our admissions staff." },
  { icon: <CalendarCheck size={28} className="text-accent" />, step: "04", title: "Offer & Enrolment", desc: "Successful applicants receive a formal offer letter. Complete enrolment by paying the acceptance fee and submitting all outstanding documentation." },
];

const fees = [
  { level: "Nursery School", termly: "₦180,000", annual: "₦540,000", note: "Ages 2–5" },
  { level: "Primary School", termly: "₦220,000", annual: "₦660,000", note: "Ages 6–11" },
  { level: "Secondary School", termly: "₦300,000", annual: "₦900,000", note: "Ages 12–18" },
];

export default function Admissions() {
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    level: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative pt-36 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,#5AB8E8,transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 text-white relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Join Our Community</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 max-w-3xl leading-tight">
              Admissions 2025 — Now Open
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              We welcome applications from families who share our commitment to excellence. Discover how simple it is to secure your child's place at Girau International School.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
              <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
              <ChevronRight size={14} />
              <span className="text-accent">Admissions</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Simple Process</p>
            <h2 className="text-4xl font-serif font-bold text-primary">How to Apply</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative">
                <div className="text-7xl font-serif font-bold text-gray-100 mb-4 leading-none">{s.step}</div>
                <div className="mb-4">{s.icon}</div>
                <h4 className="text-xl font-serif font-bold text-primary mb-3">{s.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 w-8 text-gray-300">
                    <ChevronRight size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">What You Need</p>
            <h2 className="text-4xl font-serif font-bold text-primary">Application Requirements</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "For All Applicants",
                items: ["Completed application form", "Recent passport photograph (2 copies)", "Birth certificate or proof of age", "Previous school reports (last 2 years)", "Immunisation records"],
              },
              {
                title: "Secondary Applicants Only",
                items: ["BECE results (if available)", "Letter of recommendation from previous school", "Personal statement from the student", "Entrance examination results", "Parent/guardian ID card"],
              },
            ].map((req, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 border border-gray-100">
                <h4 className="font-serif font-bold text-xl text-primary mb-6 pb-4 border-b border-gray-100">{req.title}</h4>
                <ul className="space-y-3">
                  {req.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-700 text-sm">
                      <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <span className="w-2 h-2 rounded-full bg-accent" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Transparent Pricing</p>
            <h2 className="text-4xl font-serif font-bold">School Fees Overview</h2>
            <p className="text-white/70 mt-4 max-w-xl mx-auto text-sm">Fees are reviewed annually. Contact us for information on available bursaries and payment plans.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {fees.map((fee, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className={`p-8 border ${i === 2 ? "border-accent bg-accent/10" : "border-white/20 bg-white/5"} text-center`}>
                <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-2">{fee.note}</span>
                <h4 className="text-xl font-serif font-bold mb-6">{fee.level}</h4>
                <div className="mb-1">
                  <span className="text-3xl font-serif font-bold">{fee.termly}</span>
                </div>
                <span className="text-white/60 text-sm block mb-4">per term</span>
                <div className="border-t border-white/10 pt-4 text-white/70 text-sm">
                  <span className="font-medium text-white">{fee.annual}</span> / year
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Get Started</p>
            <h2 className="text-4xl font-serif font-bold text-primary">Submit an Enquiry</h2>
            <p className="text-gray-600 mt-4">Fill in the form below and our admissions team will be in touch within one business day.</p>
          </motion.div>
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 border border-green-200 p-12 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck size={32} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-green-800 mb-2">Enquiry Received!</h3>
              <p className="text-green-700">Thank you. Our admissions team will contact you within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">Parent / Guardian Name *</label>
                  <input required value={formData.parentName} onChange={e => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm" placeholder="Full name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">Child's Name *</label>
                  <input required value={formData.childName} onChange={e => setFormData({ ...formData, childName: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm" placeholder="Child's full name" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">Email Address *</label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">Phone Number *</label>
                  <input required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm" placeholder="+234 800 000 0000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">Programme of Interest *</label>
                <select required value={formData.level} onChange={e => setFormData({ ...formData, level: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm bg-white">
                  <option value="">Select a level</option>
                  <option>Nursery School (Ages 2–5)</option>
                  <option>Primary School (Ages 6–11)</option>
                  <option>Secondary School (Ages 12–18)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">Additional Message</label>
                <textarea value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                  rows={4} className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm resize-none"
                  placeholder="Any questions or additional information..." />
              </div>
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white rounded-none py-6 h-auto font-bold uppercase tracking-widest text-sm">
                Submit Enquiry
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
