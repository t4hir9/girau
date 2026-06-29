"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Microscope, Music, Trophy, Globe, Palette, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const programs = [
  {
    label: "Ages 2–5",
    level: "Early Years & Nursery",
    image: "/images/nursery.png",
    tag: "Early Childhood",
    color: "bg-[#5AB8E8]",
    desc: "A nurturing, play-based environment that cultivates foundational skills in literacy, numeracy, social interaction, and creative expression. Our Early Years programme sets the tone for a lifelong love of learning — complemented by our Islamiyya section which builds character, values, and spiritual grounding.",
    highlights: ["Child-centred learning", "Phonics & early literacy", "Creative play & arts", "Outdoor exploration", "Islamiyya & character education"],
  },
  {
    label: "Ages 6–11",
    level: "Primary School",
    image: "/images/primary.png",
    tag: "Primary Education",
    color: "bg-primary",
    desc: "Our Primary programme blends the best of international curricula with locally relevant content, building confident readers, critical thinkers, and collaborative learners who are prepared for the rigours ahead.",
    highlights: ["Core subjects: English, Maths, Science", "Integrated ICT programme", "Nigerian history & culture", "Physical Education & Sport", "Student leadership opportunities"],
  },
  {
    label: "Ages 12–18",
    level: "Secondary School",
    image: "/images/science-lab.png",
    tag: "Secondary Education",
    color: "bg-accent",
    desc: "Our Secondary school delivers an internationally benchmarked curriculum leading to recognised qualifications. Students emerge ready for top universities in Nigeria, the UK, the US, and beyond.",
    highlights: ["WAEC / NECO preparation", "Sciences, Arts & Commercial tracks", "University counselling", "Research & project-based learning", "Debate, Model UN & STEM clubs"],
  },
];

const extras = [
  { icon: <Trophy size={22} className="text-accent" />, title: "Sports & Athletics", desc: "Football, basketball, athletics, swimming, and more — competitive and recreational." },
  { icon: <Music size={22} className="text-accent" />, title: "Performing Arts", desc: "Drama, choir, dance, and instrumental music programmes for all ages." },
  { icon: <Microscope size={22} className="text-accent" />, title: "STEM Competitions", desc: "National and international science, technology, and robotics competitions." },
  { icon: <Globe size={22} className="text-accent" />, title: "Model United Nations", desc: "Debate, diplomacy, and global awareness built through MUN conferences." },
  { icon: <Palette size={22} className="text-accent" />, title: "Visual Arts", desc: "A dedicated art studio fostering creativity in painting, sculpture, and design." },
  { icon: <BookOpen size={22} className="text-accent" />, title: "Reading & Literary Clubs", desc: "Book clubs, storytelling circles, and a well-stocked school library." },
];

export default function Academics() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative pt-36 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,#C41E3A,transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 text-white relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Academic Programmes</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 max-w-3xl leading-tight">
              Education That Opens Every Door
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              From our earliest Nursery learners to confident Secondary students heading to world-class universities — our academic programmes challenge, support, and inspire at every stage.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
              <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
              <ChevronRight size={14} />
              <span className="text-accent">Academics</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programme Cards */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">What We Offer</p>
            <h2 className="text-4xl font-serif font-bold text-primary">Three Stages. One Journey.</h2>
          </motion.div>
          <div className="space-y-24">
            {programs.map((prog, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`grid md:grid-cols-2 gap-0 overflow-hidden shadow-lg ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className={`${i % 2 !== 0 ? "md:order-2" : ""} relative overflow-hidden`}>
                  <img src={prog.image} alt={prog.level} className="w-full h-full min-h-[360px] object-cover" />
                  <div className={`absolute top-6 left-6 ${prog.color} text-white text-xs font-bold uppercase tracking-widest px-4 py-2`}>
                    {prog.tag}
                  </div>
                </div>
                <div className={`${i % 2 !== 0 ? "md:order-1" : ""} bg-gray-50 p-10 flex flex-col justify-center`}>
                  <span className="text-sm text-gray-400 font-medium uppercase tracking-wider mb-2">{prog.label}</span>
                  <h3 className="text-3xl font-serif font-bold text-primary mb-4">{prog.level}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">{prog.desc}</p>
                  <ul className="space-y-3">
                    {prog.highlights.map((h, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link href="/admissions">
                    <Button className="mt-8 bg-accent hover:bg-accent/90 text-white rounded-none px-8 py-5 h-auto font-bold uppercase tracking-widest text-xs self-start">
                      Apply for {prog.level}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurriculars */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Beyond the Classroom</p>
            <h2 className="text-4xl font-serif font-bold">Extracurricular Activities</h2>
            <p className="text-white/70 max-w-2xl mx-auto mt-4">
              We believe the whole child matters. Our extensive co-curricular programme develops talent, discipline, teamwork, and joy in over 40 activities.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {extras.map((e, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors group"
              >
                <div className="mb-4 p-3 bg-white/10 inline-block">{e.icon}</div>
                <h4 className="text-lg font-serif font-semibold mb-3 group-hover:text-accent transition-colors">{e.title}</h4>
                <p className="text-white/65 text-sm leading-relaxed">{e.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Find the Right Programme for Your Child</h2>
            <p className="text-gray-600 mb-8">Our admissions team is happy to guide you through our programmes and answer any questions.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/admissions">
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-none px-10 py-6 h-auto font-bold uppercase tracking-widest text-sm">
                  Apply Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-10 py-6 h-auto font-bold uppercase tracking-widest text-sm">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
