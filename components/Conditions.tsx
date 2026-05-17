"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const conditions = [
  {
    title: "Back Pain & Spine",
    icon: "🦴",
    color: "#0369a1",
    description:
      "Comprehensive treatment for lumbar pain, herniated discs, sciatica, and postural issues affecting daily life.",
    causes: ["Sedentary lifestyle", "Poor posture", "Disc herniation", "Muscle strain", "Spondylitis"],
    treatment: "Manual therapy, core strengthening, TENS, ultrasound, postural correction exercises.",
  },
  {
    title: "Knee & Hip Pain",
    icon: "🦵",
    color: "#059669",
    description:
      "Expert management of osteoarthritis, ligament injuries, bursitis and post-replacement rehabilitation.",
    causes: ["Osteoarthritis", "Ligament tears", "Meniscal injury", "IT band syndrome", "Hip dysplasia"],
    treatment: "Strengthening exercises, hydrotherapy, laser therapy, joint mobilisation, gait training.",
  },
  {
    title: "Sports Injuries",
    icon: "⚡",
    color: "#d97706",
    description:
      "Rapid recovery protocols for athletes — sprains, strains, muscle tears, and overuse injuries.",
    causes: ["Muscle strains", "Ankle sprains", "Tennis/golfer's elbow", "Stress fractures", "Overuse injury"],
    treatment: "Sport-specific rehab, taping/bracing, cryotherapy, proprioception training, return-to-sport protocol.",
  },
  {
    title: "Post-Surgery Rehab",
    icon: "🏥",
    color: "#7c3aed",
    description:
      "Structured recovery after knee replacement, ACL repair, spinal surgery, and shoulder surgery.",
    causes: ["Total knee replacement", "ACL reconstruction", "Spinal fusion", "Rotator cuff repair", "Hip replacement"],
    treatment: "Phased rehabilitation, mobility restoration, strengthening, scar tissue management, functional training.",
  },
  {
    title: "Shoulder & Neck Pain",
    icon: "💪",
    color: "#0891b2",
    description:
      "Relief from frozen shoulder, cervical spondylosis, whiplash, and rotator cuff disorders.",
    causes: ["Frozen shoulder", "Cervical spondylosis", "Whiplash", "Rotator cuff tear", "Tech neck"],
    treatment: "Joint mobilisation, dry needling, traction, strengthening, postural re-education.",
  },
  {
    title: "Pediatric Physiotherapy",
    icon: "👶",
    color: "#db2777",
    description:
      "Gentle, child-friendly therapy for developmental delays, cerebral palsy, torticollis, and sports injuries in children.",
    causes: ["Developmental delay", "Cerebral palsy", "Torticollis", "Scoliosis", "Sports injuries"],
    treatment: "Play-based therapy, neurodevelopmental techniques, sensory integration, balance training.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Conditions() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="conditions" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-[#0369a1]/10 text-[#0369a1] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Conditions We Treat
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Expert Care for Every Condition
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our BPT &amp; MPT qualified therapists provide evidence-based treatment tailored to your specific condition and recovery goals.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {conditions.map((condition) => (
            <motion.div
              key={condition.title}
              variants={cardVariants}
              onClick={() => setExpanded(expanded === condition.title ? null : condition.title)}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ backgroundColor: condition.color + "15" }}
                >
                  {condition.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{condition.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{condition.description}</p>

                <div className="flex items-center gap-1 mt-4" style={{ color: condition.color }}>
                  <span className="text-sm font-medium">
                    {expanded === condition.title ? "Show less" : "Learn more"}
                  </span>
                  <motion.span
                    animate={{ rotate: expanded === condition.title ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs"
                  >
                    ▼
                  </motion.span>
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expanded === condition.title && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" as const }}
                    className="overflow-hidden"
                  >
                    <div
                      className="px-6 pb-6 border-t"
                      style={{ borderColor: condition.color + "30" }}
                    >
                      <div className="pt-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Common Causes:</h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {condition.causes.map((cause) => (
                            <span
                              key={cause}
                              className="text-xs px-3 py-1 rounded-full font-medium"
                              style={{ backgroundColor: condition.color + "15", color: condition.color }}
                            >
                              {cause}
                            </span>
                          ))}
                        </div>
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Treatment Approach:</h4>
                        <p className="text-sm text-gray-600">{condition.treatment}</p>
                        <a
                          href="#booking"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-4 inline-block text-sm font-semibold px-5 py-2 rounded-full text-white transition-all"
                          style={{ backgroundColor: condition.color }}
                        >
                          Book for {condition.title}
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
