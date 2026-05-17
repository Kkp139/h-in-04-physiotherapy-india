"use client";
import { motion } from "framer-motion";

const features = [
  "On-site ergonomic workstation assessments",
  "Group physiotherapy & stretching sessions",
  "Posture correction workshops",
  "Monthly health reports per employee",
  "Priority clinic appointments for staff",
];

const plans = [
  { name: "Starter", price: "₹5,000", unit: "/ month", for: "Up to 10 employees", highlight: false },
  { name: "Business", price: "₹12,000", unit: "/ month", for: "Up to 30 employees", highlight: true },
  { name: "Enterprise", price: "Custom", unit: "quote", for: "50+ employees", highlight: false },
];

export default function CorporateWellness() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0c4a6e] to-[#0369a1] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-[#10b981] font-semibold text-sm uppercase tracking-wider">For Businesses</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Corporate Wellness Programs</h2>
          <p className="text-blue-100 max-w-xl mx-auto">Reduce sick days, improve productivity and keep your team healthy with our tailored workplace wellness packages.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
          >
            <h3 className="text-xl font-bold mb-6 text-[#10b981]">What&apos;s Included</h3>
            <ul className="space-y-4">
              {features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, ease: "easeOut" as const }}
                  className="flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#10b981] flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-blue-100">{f}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <div className="grid gap-4">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, ease: "easeOut" as const }}
                className={`rounded-2xl p-5 flex items-center justify-between ${plan.highlight ? "bg-[#10b981] text-white" : "bg-white/10 border border-white/20"}`}
              >
                <div>
                  <div className="font-bold text-lg">{plan.name}</div>
                  <div className={`text-sm ${plan.highlight ? "text-green-100" : "text-blue-200"}`}>{plan.for}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{plan.price}</div>
                  <div className={`text-xs ${plan.highlight ? "text-green-100" : "text-blue-300"}`}>{plan.unit}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, ease: "easeOut" as const }}
          className="mt-10 text-center"
        >
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20Corporate%20Wellness%20packages%20for%20my%20company."
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#0369a1] hover:bg-blue-50 px-8 py-4 rounded-full font-bold text-base transition-all"
          >
            📲 Request Corporate Quote on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
