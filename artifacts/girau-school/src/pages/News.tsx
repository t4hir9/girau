"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Clock, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const news = [
  {
    image: "/images/graduation.png",
    category: "Achievement",
    title: "Class of 2024 Achieves Historic 100% University Placement",
    excerpt: "For the third consecutive year, every Girau International School Secondary graduate has secured admission into a university — with 30% receiving offers from institutions in the United Kingdom, United States, and Canada.",
    date: "June 15, 2025",
    readTime: "4 min read",
  },
  {
    image: "/images/sports.png",
    category: "Sports",
    title: "Girau Wins Kaduna State Inter-School Football Championship",
    excerpt: "Our senior football team clinched the Kaduna State Inter-School Football Championship trophy, defeating St. Joseph's College 3–1 in a thrilling final at the state stadium.",
    date: "May 28, 2025",
    readTime: "3 min read",
  },
  {
    image: "/images/science-lab.png",
    category: "STEM",
    title: "Students Place Second at National Science Olympiad",
    excerpt: "A team of five Girau Secondary students earned silver at the Nigeria National Science Olympiad, presenting original research on renewable energy solutions for rural communities.",
    date: "April 10, 2025",
    readTime: "5 min read",
  },
  {
    image: "/images/library.png",
    category: "Facilities",
    title: "New State-of-the-Art Library and Resource Centre Inaugurated",
    excerpt: "Girau International School officially opened its new 1,000-seat library and digital resource centre — one of the most modern school libraries in northern Nigeria — equipped with over 15,000 volumes and high-speed internet.",
    date: "March 3, 2025",
    readTime: "3 min read",
  },
  {
    image: "/images/primary.png",
    category: "Community",
    title: "Annual Cultural Day Celebrates Nigeria's Rich Heritage",
    excerpt: "Students, teachers, and families came together in colourful traditional attire for our annual Cultural Day — a celebration of Nigeria's 36 states, their foods, dances, and stories.",
    date: "February 20, 2025",
    readTime: "2 min read",
  },
  {
    image: "/images/nursery.png",
    category: "Early Years",
    title: "Nursery Department Launches 'Little Scientists' Programme",
    excerpt: "Our Nursery section introduces a new hands-on STEM exploratory programme for children aged 3–5, designed to ignite curiosity through fun, age-appropriate experiments and discovery activities.",
    date: "January 15, 2025",
    readTime: "3 min read",
  },
];

const events = [
  { title: "Open Day — Nursery & Primary", date: "July 12, 2025", time: "9:00 AM – 1:00 PM", type: "Open Day" },
  { title: "Secondary School Entrance Assessment", date: "July 19, 2025", time: "8:00 AM – 12:00 PM", type: "Admissions" },
  { title: "New Academic Year Resumes", date: "September 8, 2025", time: "7:30 AM", type: "Academic" },
  { title: "Inter-House Sports Competition", date: "October 25, 2025", time: "All Day", type: "Sports" },
  { title: "Annual Parent-Teacher Conference", date: "November 15, 2025", time: "10:00 AM – 4:00 PM", type: "Community" },
  { title: "End of Year Prize Giving & Graduation", date: "December 13, 2025", time: "2:00 PM", type: "Ceremony" },
];

const categoryColors: Record<string, string> = {
  Achievement: "bg-primary text-white",
  Sports: "bg-[#5AB8E8] text-white",
  STEM: "bg-accent text-white",
  Facilities: "bg-gray-800 text-white",
  Community: "bg-green-700 text-white",
  "Early Years": "bg-purple-700 text-white",
};

const typeColors: Record<string, string> = {
  "Open Day": "text-[#5AB8E8]",
  Admissions: "text-accent",
  Academic: "text-primary",
  Sports: "text-green-600",
  Community: "text-purple-600",
  Ceremony: "text-yellow-600",
};

export default function News() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative pt-36 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,#5AB8E8,transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 text-white relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Latest Updates</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 max-w-3xl leading-tight">
              News & Events
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Stay connected with the life of Girau International School — achievements, events, community moments, and stories from our students and staff.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
              <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
              <ChevronRight size={14} />
              <span className="text-accent">News & Events</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">School News</p>
            <h2 className="text-4xl font-serif font-bold text-primary">Latest Stories</h2>
          </motion.div>

          {/* Featured */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 grid md:grid-cols-2 overflow-hidden shadow-md">
            <div className="relative overflow-hidden">
              <img src={news[0].image} alt={news[0].title} className="w-full h-full min-h-72 object-cover" />
              <span className={`absolute top-4 left-4 text-xs font-bold uppercase tracking-widest px-3 py-1 ${categoryColors[news[0].category]}`}>
                {news[0].category}
              </span>
            </div>
            <div className="bg-gray-50 p-10 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                <span className="flex items-center gap-1"><Calendar size={12} /> {news[0].date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {news[0].readTime}</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-primary mb-4 leading-tight">{news[0].title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{news[0].excerpt}</p>
              <button className="flex items-center gap-2 text-accent font-bold text-sm uppercase tracking-wider hover:gap-4 transition-all">
                Read Full Story <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.slice(1).map((item, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="group overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative overflow-hidden h-52">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className={`absolute top-4 left-4 text-xs font-bold uppercase tracking-widest px-3 py-1 ${categoryColors[item.category]}`}>
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-gray-400 text-xs mb-3">
                    <span className="flex items-center gap-1"><Calendar size={11} /> {item.date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {item.readTime}</span>
                  </div>
                  <h4 className="font-serif font-bold text-primary text-lg leading-tight mb-3 group-hover:text-accent transition-colors">{item.title}</h4>
                  <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">{item.excerpt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Mark Your Calendar</p>
            <h2 className="text-4xl font-serif font-bold text-primary">Upcoming Events</h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-4">
            {events.map((ev, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center gap-6 hover:border-accent/30 hover:shadow-sm transition-all">
                <div className="bg-primary text-white text-center px-6 py-4 shrink-0">
                  <div className="text-2xl font-serif font-bold">{ev.date.split(" ")[1].replace(",", "")}</div>
                  <div className="text-xs uppercase tracking-widest opacity-80">{ev.date.split(" ")[0]}</div>
                </div>
                <div className="flex-1">
                  <span className={`text-xs font-bold uppercase tracking-widest ${typeColors[ev.type] || "text-primary"} block mb-1`}>{ev.type}</span>
                  <h4 className="font-serif font-semibold text-gray-900 text-lg">{ev.title}</h4>
                  <p className="text-gray-500 text-sm flex items-center gap-1 mt-1"><Clock size={13} /> {ev.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-serif font-bold mb-4">Come See the School for Yourself</h2>
            <p className="text-white/70 mb-8">Book a place at our next Open Day and let your child experience what Girau has to offer.</p>
            <Link href="/admissions">
              <Button className="bg-accent hover:bg-accent/90 text-white rounded-none px-10 py-6 h-auto font-bold uppercase tracking-widest text-sm">
                Register for Open Day
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
