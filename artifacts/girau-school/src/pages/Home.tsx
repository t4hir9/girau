"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Users, Trophy, ChevronRight, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-primary/70 z-10" />
          <img 
            src="/images/hero.png" 
            alt="Girau International School Campus" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 text-center text-white mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-xs font-bold tracking-widest uppercase mb-6 bg-white/10 backdrop-blur-sm">
              Established 1998 • Kaduna, Nigeria
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight text-shadow-lg">
              Excellence in Every <br className="hidden md:block" />
              Step of the Journey
            </h1>
            <p className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto opacity-90">
              Learn, Live, Achieve. Shaping the minds of tomorrow's leaders in a world-class African setting.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/admissions">
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-none px-8 py-7 font-bold uppercase tracking-widest text-sm w-full sm:w-auto h-auto">
                  Begin Admission Process
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-none px-8 py-7 font-bold uppercase tracking-widest text-sm w-full sm:w-auto h-auto">
                  Discover Our Heritage
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {[
              { number: "300+", label: "Enrolled Students" },
              { number: "Cat. A", label: "State Quality Rating" },
              { number: "4", label: "Academic Programmes" },
              { number: "40+", label: "Extracurriculars" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center px-4"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm font-semibold tracking-wider text-gray-500 uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:w-1/2 relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-sm relative">
                <img src="/images/principal.png" alt="Principal" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-primary/10"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 shadow-xl max-w-xs hidden md:block">
                <div className="text-accent mb-4"><BookOpen size={32} /></div>
                <h4 className="font-serif font-bold text-xl mb-2">A Tradition of Rigor</h4>
                <p className="text-gray-600 text-sm">We don't just teach. We cultivate intellect, character, and global perspective.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:w-1/2"
            >
              <div className="text-accent font-bold tracking-widest uppercase text-sm mb-4">Welcome to Girau</div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
                Where Northern Heritage Meets Global Ambition.
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Girau International School, we believe in the boundless potential of every child. Located in the heart of Kaduna, our campus is a sanctuary of learning designed to inspire greatness.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our curriculum bridges the rigorous standards of international education with the rich cultural fabric of our community. From nursery to secondary, we provide a continuous, cohesive educational journey that prepares students not just for exams, but for life.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "State-of-the-art academic facilities",
                  "Internationally certified educators",
                  "Holistic character development program",
                  "Exceptional athletic and arts opportunities"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center text-primary shrink-0">
                      <ChevronRight size={14} />
                    </div>
                    <span className="font-medium text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/about">
                <Button variant="link" className="text-primary hover:text-accent p-0 font-bold uppercase tracking-widest text-sm h-auto flex items-center gap-2 group">
                  Read the Principal's Welcome <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">The Academic Journey</h2>
            <p className="text-gray-600 text-lg">A seamless progression of excellence from early childhood through university preparation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Nursery School",
                image: "/images/nursery.png",
                desc: "Fostering curiosity and a love for learning in our youngest students through structured play and discovery.",
                ages: "Ages 2-5"
              },
              {
                title: "Primary School",
                image: "/images/primary.png",
                desc: "Building a strong foundation in core subjects while developing critical thinking and collaborative skills.",
                ages: "Ages 6-11"
              },
              {
                title: "Secondary School",
                image: "/images/science-lab.png",
                desc: "Rigorous academic preparation, leadership development, and specialized subject mastery for university.",
                ages: "Ages 12-17"
              }
            ].map((program, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <div className="overflow-hidden mb-6 rounded-sm relative aspect-[4/3]">
                  <img 
                    src={program.image} 
                    alt={program.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
                    {program.ages}
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.desc}</p>
                <Link href="/academics">
                  <span className="text-accent font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:gap-3 transition-all">
                    Explore Program <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
          <GraduationCap size={400} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-white">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to shape their future?</h2>
              <p className="text-blue-100 text-lg">Admissions for the 2025/2026 academic year are now open. Limited spaces available across all year groups.</p>
            </div>
            <div className="shrink-0 flex gap-4">
              <Link href="/admissions">
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-none px-8 py-6 font-bold uppercase tracking-widest text-sm">
                  Apply Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
