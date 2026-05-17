"use client";
import { motion } from "framer-motion";

const reviews = [
  { name: "Manish Patel", condition: "Chronic Back Pain", rating: 5, text: "After 3 years of back pain I was sceptical, but 8 sessions at ActiveCare and I'm back to playing cricket. Dr. Joshi's manual therapy is exceptional." },
  { name: "Priya Shah", condition: "Post-ACL Surgery", rating: 5, text: "My knee surgery rehab was scary but the team made it smooth. 12 weeks and I'm walking normally again. The home exercise program really helped." },
  { name: "Rohan Mehta", condition: "Shoulder Injury", rating: 5, text: "Sports injury from the gym. Very professional assessment, great ultrasound therapy. Recovered in 6 weeks. Will recommend to every athlete I know." },
  { name: "Sunita Desai", condition: "Cervical Spondylosis", rating: 5, text: "Neck pain for years, tried everything. ActiveCare's cervical traction and exercises made a real difference in just 10 sessions. Outstanding team." },
  { name: "Arjun Kothari", condition: "Knee Replacement Rehab", rating: 5, text: "Post knee replacement, the physio team were extremely patient and professional. Home visits were a lifesaver in the early weeks. Thank you!" },
];

export default function Reviews() {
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
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c4a6e] mb-4">Patient Recovery Stories</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex">{"★★★★★".split("").map((s, i) => <span key={i} className="text-amber-400 text-xl">{s}</span>)}</div>
            <span className="text-slate-600 font-medium">4.9/5 from 200+ patients</span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-blue-100"
            >
              <div className="flex mb-3">
                {Array.from({ length: r.rating }).map((_, j) => <span key={j} className="text-amber-400">★</span>)}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">&quot;{r.text}&quot;</p>
              <div className="border-t border-slate-100 pt-4">
                <div className="font-bold text-[#0c4a6e]">{r.name}</div>
                <div className="text-[#059669] text-xs font-medium">{r.condition}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
