"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Conditions", href: "#conditions" },
    { label: "Therapists", href: "#therapists" },
    { label: "Equipment", href: "#equipment" },
    { label: "Corporate", href: "#corporate" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" as const }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg" : "bg-[#0369a1]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            scrolled ? "bg-[#0369a1]" : "bg-white/20"
          }`}>
            <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
              {/* Human movement / running figure */}
              <circle cx="20" cy="8" r="4" fill={scrolled ? "white" : "#fff"} />
              <path
                d="M14 18 C14 14 18 12 20 12 C22 12 25 13 26 15 L28 22 L24 24 L22 30 L18 30 L16 24 L13 26 L10 22 Z"
                fill={scrolled ? "white" : "#fff"}
              />
              <path
                d="M16 24 L12 32 M22 30 L24 36"
                stroke={scrolled ? "white" : "#fff"}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <div className={`font-bold text-base leading-tight ${scrolled ? "text-[#0369a1]" : "text-white"}`}>
              ActiveCare
            </div>
            <div className={`text-xs leading-tight ${scrolled ? "text-gray-500" : "text-blue-100"}`}>
              Physiotherapy & Rehab
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-gray-700 hover:text-[#0369a1]"
                  : "text-blue-100 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              scrolled
                ? "bg-[#0369a1] text-white hover:bg-[#075985]"
                : "bg-white text-[#0369a1] hover:bg-blue-50"
            }`}
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 rounded-lg ${scrolled ? "text-gray-700" : "text-white"}`}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current mb-1" />
          <div className="w-5 h-0.5 bg-current" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" as const }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-700 font-medium hover:text-[#0369a1]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="bg-[#0369a1] text-white text-center py-3 rounded-full font-semibold"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
