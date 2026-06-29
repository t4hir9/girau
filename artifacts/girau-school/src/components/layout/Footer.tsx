import { Link } from "wouter";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#122055] text-white pt-20 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src="/girau-logo.png" alt="Girau International School Logo" className="w-12 h-12 bg-white rounded-full p-1" />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-tight">
                  Girau International School
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              A prestigious international school in Kaduna offering a world-class education grounded in excellence, character, and community.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-3">
              <li><Link href="/about"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">About Us</span></Link></li>
              <li><Link href="/academics"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Academics</span></Link></li>
              <li><Link href="/admissions"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Admissions</span></Link></li>
              <li><Link href="/news"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">News & Events</span></Link></li>
              <li><Link href="/gallery"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Gallery</span></Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 relative inline-block">
              Our Programs
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-3">
              <li><Link href="/academics"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Nursery School</span></Link></li>
              <li><Link href="/academics"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Primary School</span></Link></li>
              <li><Link href="/academics"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Secondary School</span></Link></li>
              <li><Link href="/academics"><span className="text-gray-300 hover:text-white hover:pl-2 transition-all cursor-pointer block">Extracurricular</span></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-accent shrink-0" size={20} />
                <span className="text-gray-300 text-sm">123 Education Avenue, GRA<br />Kaduna, Nigeria</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-accent shrink-0" size={20} />
                <span className="text-gray-300 text-sm">+234 (0) 800 123 4567<br />+234 (0) 800 123 4568</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-accent shrink-0" size={20} />
                <span className="text-gray-300 text-sm">admissions@girauschool.com<br />info@girauschool.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Girau International School. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
