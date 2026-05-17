"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "How many sessions will I need?", a: "It varies by condition. Acute injuries may need 4–6 sessions, while chronic conditions like spondylosis typically take 8–12 sessions. Your therapist will give a realistic estimate after the initial assessment." },
  { q: "Do you provide home physiotherapy visits?", a: "Yes! We offer home visits across Ahmedabad for post-surgery patients, elderly patients, and those unable to travel. Additional charges apply based on location." },
  { q: "Is physiotherapy covered by health insurance?", a: "Many health insurance policies in India cover physiotherapy. We provide detailed bills and treatment records to support your insurance claim. Please check with your insurer." },
  { q: "What should I wear for physiotherapy sessions?", a: "Wear comfortable, loose-fitting clothing that allows easy movement. For lower limb conditions, wear shorts if possible. You may change at the clinic." },
  { q: "Can physiotherapy help with chronic back pain?", a: "Absolutely. Physiotherapy is one of the most effective treatments for chronic back pain. A combination of manual therapy, specific exercises and postural correction can provide significant, lasting relief." },
  { q: "Do you treat children?", a: "Yes. We provide paediatric physiotherapy for children with developmental delays, sports injuries, and post-surgical rehabilitation." },
  { q: "What is the difference between physiotherapy and chiropractic?", a: "Physiotherapy takes a broader approach using exercises, electrotherapy and manual techniques. Chiropractic focuses primarily on spinal manipulation. Both can be effective — your therapist will advise on the best approach." },
  { q: "How do I book a corporate wellness assessment?", a: "WhatsApp or call us with your company details and employee count. We'll arrange a free 30-minute discovery call to understand your needs and propose a tailored program." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c4a6e] mb-4">Frequently Asked Questions</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, ease: "easeOut" as const }} className="border border-blue-100 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-[#0c4a6e] hover:bg-[#f0f9ff] transition-colors">
                <span>{faq.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-[#0369a1] text-2xl leading-none ml-4 shrink-0">+</motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
