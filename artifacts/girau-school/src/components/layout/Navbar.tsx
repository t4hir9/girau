"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const location = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "News & Events", href: "/news" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-primary text-white shadow-lg py-3" : "bg-transparent text-white py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img src="/girau-logo.png" alt="Girau International School Logo" className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full p-1" />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg md:text-xl leading-tight tracking-wide">
                  Girau International School
                </span>
                <span className="text-xs md:text-sm font-medium opacity-80 tracking-widest uppercase">
                  Learn, Live, Achieve
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-sm font-medium tracking-wide uppercase cursor-pointer hover:text-accent transition-colors ${
                    location === link.href ? "text-accent border-b-2 border-accent pb-1" : ""
                  }`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/admissions">
              <Button className="bg-accent text-white hover:bg-accent/90 rounded-none px-6 py-5 font-bold uppercase tracking-widest text-xs ml-4">
                Apply Now
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary w-full border-t border-white/10"
          >
            <nav className="flex flex-col container mx-auto px-4 py-4">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div
                    className={`block py-3 text-sm font-medium uppercase tracking-wider border-b border-white/10 cursor-pointer ${
                      location === link.href ? "text-accent" : "text-white hover:text-accent"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </div>
                </Link>
              ))}
              <div className="pt-6 pb-2">
                <Link href="/admissions">
                  <Button className="w-full bg-accent text-white hover:bg-accent/90 rounded-none py-6 font-bold uppercase tracking-widest text-sm">
                    Apply Now
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
