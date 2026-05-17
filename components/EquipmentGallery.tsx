"use client";
import { motion } from "framer-motion";

const equipment = [
  { name: "TENS Machine", desc: "Transcutaneous electrical nerve stimulation for pain relief", icon: "⚡" },
  { name: "Ultrasound Therapy", desc: "Deep tissue healing using therapeutic sound waves", icon: "🔊" },
  { name: "Laser Therapy", desc: "Low-level laser for faster tissue repair & inflammation reduction", icon: "🔴" },
  { name: "Cervical Traction", desc: "Spinal decompression for neck & back conditions", icon: "🔩" },
  { name: "Parallel Bars", desc: "Gait training & rehabilitation post-surgery or injury", icon: "🏋️" },
  { name: "Gym Ball & Resistance", desc: "Core strengthening and functional rehab exercises", icon: "🟢" },
];

export default function EquipmentGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-[#059669] font-semibold text-sm uppercase tracking-wider">Modern Facility</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c4a6e] mt-2 mb-4">Advanced Equipment</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Our clinic is equipped with the latest physiotherapy technology for faster, more effective recovery.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {equipment.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" as const }}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-[#f0f9ff] to-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-[#0c4a6e] text-lg mb-2">{item.name}</h3>
              <p className="text-slate-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, ease: "easeOut" as const }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#059669]/10 text-[#059669] border border-[#059669]/20 px-5 py-2.5 rounded-full text-sm font-semibold">
            ✓ All equipment is ISO-certified and regularly maintained
          </div>
        </motion.div>
      </div>
    </section>
  );
}
