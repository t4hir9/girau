"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ChevronRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const info = [
  {
    icon: <MapPin size={24} className="text-accent" />,
    title: "Our Location",
    lines: ["Plot 283621, Road B, Beside MPH Estate", "Millennium City, Kaduna, Nigeria"],
  },
  {
    icon: <Phone size={24} className="text-accent" />,
    title: "Phone Number",
    lines: ["+234 706 776 4310"],
  },
  {
    icon: <Mail size={24} className="text-accent" />,
    title: "Email Address",
    lines: ["girauinternationalschool@gmail.com"],
  },
  {
    icon: <Clock size={24} className="text-accent" />,
    title: "Office Hours",
    lines: ["Monday – Friday: 7:30 AM – 4:30 PM", "Saturday: 9:00 AM – 12:00 PM"],
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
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
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,#5AB8E8,transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 text-white relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Get in Touch</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 max-w-3xl leading-tight">
              We Would Love to Hear From You
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Whether you have questions about admissions, want to schedule a school tour, or simply want to learn more — our team is ready to help.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
              <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
              <ChevronRight size={14} />
              <span className="text-accent">Contact</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {info.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 border border-gray-100 hover:border-accent/30 hover:shadow-md transition-all"
              >
                <div className="mb-4 p-3 bg-accent/10 inline-block">{item.icon}</div>
                <h4 className="font-serif font-bold text-primary text-lg mb-3">{item.title}</h4>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-gray-600 text-sm leading-relaxed">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Map Placeholder */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Find Us</p>
              <h2 className="text-3xl font-serif font-bold text-primary mb-8">Our Location in Kaduna</h2>
              <div className="bg-primary/5 border border-gray-200 relative overflow-hidden" style={{ height: "420px" }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <MapPin size={36} className="text-primary" />
                  </div>
                  <h4 className="font-serif font-bold text-primary text-xl mb-2">Girau International School</h4>
                  <p className="text-gray-500 text-sm mb-6">Plot 283621, Road B, Beside MPH Estate, Millennium City, Kaduna</p>
                  <a
                    href="https://www.google.com/maps/search/Millennium+City+Kaduna+Nigeria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-white px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>
                {/* decorative grid */}
                <svg className="absolute inset-0 opacity-5 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1B2F7A" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              <div className="mt-8 bg-primary text-white p-6">
                <p className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Getting Here</p>
                <p className="text-white/80 text-sm leading-relaxed">
                  We are located in Millennium City, Kaduna — beside MPH Estate on Road B. The campus is easily accessible from the Kaduna city centre. Ample parking is available on site.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Send a Message</p>
              <h2 className="text-3xl font-serif font-bold text-primary mb-8">Contact Form</h2>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 border border-green-200 p-12 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-green-800 mb-2">Message Sent!</h3>
                  <p className="text-green-700 text-sm">Thank you for reaching out. We will respond to you within one business day.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Full Name *</label>
                      <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm bg-white" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Phone Number</label>
                      <input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm bg-white" placeholder="+234 800 000 0000" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Email Address *</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm bg-white" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Subject *</label>
                    <select required value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm bg-white">
                      <option value="">Select a subject</option>
                      <option>General Enquiry</option>
                      <option>Admissions Information</option>
                      <option>School Tour Request</option>
                      <option>Fee & Payment Enquiry</option>
                      <option>Media & Press</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Your Message *</label>
                    <textarea required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                      rows={5} className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-primary text-sm bg-white resize-none"
                      placeholder="How can we help you?" />
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white rounded-none py-6 h-auto font-bold uppercase tracking-widest text-sm">
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Admissions Open</p>
            <h2 className="text-3xl font-serif font-bold mb-4">Secure Your Child's Place Today</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">Places are limited. Don't miss the opportunity to give your child a world-class education right here in Kaduna.</p>
            <Link href="/admissions">
              <Button className="bg-accent hover:bg-accent/90 text-white rounded-none px-10 py-6 h-auto font-bold uppercase tracking-widest text-sm">
                Start Application
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
