"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const conditions = [
  { label: "Back Pain", icon: "🦴" },
  { label: "Knee Pain", icon: "🦵" },
  { label: "Sports Injury", icon: "⚡" },
  { label: "Post-Surgery", icon: "🏥" },
];

const stats = [
  { value: "3,000+", label: "Patients Recovered" },
  { value: "8", label: "Expert Therapists" },
  { value: "Home Visits", label: "Available" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const [selectedCondition, setSelectedCondition] = useState("Back Pain");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0369a1] via-[#075985] to-[#0c4a6e]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border-2 border-white" />
        <div className="absolute top-40 right-40 w-40 h-40 rounded-full border border-white" />
        <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full border border-white" />
        <div className="absolute bottom-40 left-32 w-24 h-24 rounded-full border-2 border-white" />
      </div>

      {/* Green accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#059669] to-[#10b981]" />

      <div className="relative max-w-6xl mx-auto px-6 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              BPT & MPT Qualified Therapists · Ahmedabad
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            Get Back to Moving,{" "}
            <span className="text-[#10b981]">Pain-Free</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl"
          >
            Expert Physiotherapy for Sports Injuries, Back Pain, Post-Surgery Rehab &amp; Chronic Pain.
            BPT MPT Qualified Therapists. Home Visits Available. Ahmedabad.
          </motion.p>

          {/* Condition Selector */}
          <motion.div variants={itemVariants} className="mb-8">
            <p className="text-blue-200 text-sm mb-3 font-medium">Select your condition:</p>
            <div className="flex flex-wrap gap-3">
              {conditions.map((c) => (
                <button
                  key={c.label}
                  onClick={() => setSelectedCondition(c.label)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    selectedCondition === c.label
                      ? "bg-[#059669] text-white shadow-lg shadow-green-900/30 scale-105"
                      : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                  }`}
                >
                  <span>{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
            <a
              href="#booking"
              className="bg-[#059669] hover:bg-[#047857] text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Book Free Consultation
            </a>
            <a
              href={`https://wa.me/919876543210?text=Hi%2C%20I%20need%20physiotherapy%20for%20${encodeURIComponent(selectedCondition)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-200 backdrop-blur-sm"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 30C1200 70 960 10 720 30C480 50 240 0 0 30L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
