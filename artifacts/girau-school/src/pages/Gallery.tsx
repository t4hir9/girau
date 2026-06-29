"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronRight, X, ZoomIn } from "lucide-react";
import { useState } from "react";

const images = [
  { src: "/images/graduation.png", caption: "Class of 2024 Graduation Ceremony", category: "Events" },
  { src: "/images/sports.png", caption: "Inter-School Football Championship", category: "Sports" },
  { src: "/images/science-lab.png", caption: "Secondary Science Laboratory", category: "Academics" },
  { src: "/images/library.png", caption: "Our Award-Winning School Library", category: "Facilities" },
  { src: "/images/primary.png", caption: "Primary Classroom in Session", category: "Academics" },
  { src: "/images/nursery.png", caption: "Nursery Outdoor Play Area", category: "Early Years" },
  { src: "/images/hero.png", caption: "School Campus — Main Building", category: "Campus" },
  { src: "/images/principal.png", caption: "Leadership & Staff", category: "Community" },
];

const categories = ["All", "Academics", "Sports", "Events", "Facilities", "Early Years", "Campus", "Community"];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? images : images.filter(img => img.category === active);

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative pt-36 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,#C41E3A,transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 text-white relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">School Life</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 max-w-3xl leading-tight">
              A Glimpse Into Our World
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              From the classroom to the sports field, the science lab to the stage — life at Girau International School is vibrant, purposeful, and full of memorable moments.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
              <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
              <ChevronRight size={14} />
              <span className="text-accent">Gallery</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all border ${
                  active === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                custom={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="relative group overflow-hidden bg-gray-200 cursor-pointer aspect-square"
                onClick={() => setLightbox(images.indexOf(img))}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex flex-col items-center justify-center">
                  <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-3" size={28} />
                  <span className="text-white text-sm font-semibold text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-tight">
                    {img.caption}
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 bg-accent text-white text-xs font-bold uppercase tracking-widest px-2 py-1">
                  {img.category}
                </span>
              </motion.div>
            ))}
          </motion.div>
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-16">No images in this category yet.</p>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={images[lightbox].src}
                alt={images[lightbox].caption}
                className="w-full max-h-[80vh] object-contain"
              />
              <div className="bg-black/60 text-white px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{images[lightbox].caption}</p>
                  <p className="text-white/60 text-sm">{images[lightbox].category}</p>
                </div>
                <button onClick={() => setLightbox(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              {lightbox > 0 && (
                <button
                  onClick={() => setLightbox(lightbox - 1)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white px-3 py-6 transition-colors font-bold"
                >
                  ‹
                </button>
              )}
              {lightbox < images.length - 1 && (
                <button
                  onClick={() => setLightbox(lightbox + 1)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white px-3 py-6 transition-colors font-bold"
                >
                  ›
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Come See It In Person</h2>
            <p className="text-gray-600 mb-8">No photograph does justice to the energy of Girau. Book a tour and experience our campus firsthand.</p>
            <Link href="/contact">
              <button className="bg-primary hover:bg-primary/90 text-white rounded-none px-10 py-4 font-bold uppercase tracking-widest text-sm transition-colors">
                Book a Campus Tour
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
