"use client";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Initial Assessment", desc: "Comprehensive evaluation of your condition, movement, posture & pain levels by our qualified therapist.", icon: "🩺" },
  { num: "02", title: "Personalised Plan", desc: "A customised treatment plan designed specifically for your condition, goals and lifestyle.", icon: "📋" },
  { num: "03", title: "Hands-On Therapy", desc: "Expert manual therapy, electrotherapy and guided exercises each session for measurable progress.", icon: "🙌" },
  { num: "04", title: "Home Program", desc: "Take-home exercise program so you continue recovering between clinic sessions.", icon: "🏠" },
];

export default function TreatmentProcess() {
  return (
    <section className="py-20 bg-[#f0f9ff]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c4a6e] mb-4">How Your Recovery Works</h2>
          <p className="text-slate-600 max-w-xl mx-auto">A clear, structured path from pain to full movement — every step of the way.</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#0369a1] via-[#059669] to-[#0369a1] z-0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" as const }}
              className="relative z-10 text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white border-4 border-[#0369a1] flex flex-col items-center justify-center mx-auto mb-5 shadow-md">
                <span className="text-2xl">{step.icon}</span>
                <span className="text-xs font-bold text-[#0369a1]">Step {step.num}</span>
              </div>
              <h3 className="font-bold text-[#0c4a6e] text-lg mb-2">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
