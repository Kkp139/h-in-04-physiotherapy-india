"use client";

import { motion } from "framer-motion";

const therapists = [
  {
    name: "Dr. Priya Sharma",
    credentials: "BPT, MPT (Orthopaedics)",
    specialization: "Orthopaedic & Sports Rehabilitation",
    experience: "9 Years",
    expertise: ["Sports Injuries", "Post-Surgery Rehab", "Joint Disorders"],
    languages: ["Hindi", "Gujarati", "English"],
    bio: "Specialised in sports rehabilitation with advanced training in manual therapy. Has worked with state-level cricket and badminton athletes.",
    rating: 4.9,
    patients: "800+",
    color: "#0369a1",
    initials: "PS",
  },
  {
    name: "Dr. Arjun Mehta",
    credentials: "BPT, MPT (Neurology)",
    specialization: "Neurological & Paediatric Physiotherapy",
    experience: "7 Years",
    expertise: ["Stroke Rehabilitation", "Cerebral Palsy", "Parkinson's"],
    languages: ["Hindi", "Gujarati", "English"],
    bio: "Expert in neurological rehabilitation and paediatric physiotherapy. Certified in Bobath technique for neurodevelopmental therapy.",
    rating: 4.8,
    patients: "600+",
    color: "#059669",
    initials: "AM",
  },
  {
    name: "Dr. Kavita Patel",
    credentials: "BPT, MPT (Musculoskeletal)",
    specialization: "Back Pain & Spinal Rehabilitation",
    experience: "6 Years",
    expertise: ["Chronic Back Pain", "Cervical Spondylosis", "Scoliosis"],
    languages: ["Hindi", "Gujarati", "English"],
    bio: "Specialist in spinal conditions and manual therapy. Certified in McKenzie method for mechanical diagnosis and therapy of the spine.",
    rating: 4.9,
    patients: "700+",
    color: "#7c3aed",
    initials: "KP",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function TherapistProfiles() {
  return (
    <section id="therapists" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-[#059669]/10 text-[#059669] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Our Expert Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Your Physiotherapists
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            All our therapists hold BPT and MPT degrees from recognised Indian universities and bring years of clinical experience across specialisations.
          </p>
        </div>

        {/* Therapist Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {therapists.map((therapist) => (
            <motion.div
              key={therapist.name}
              variants={cardVariants}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              {/* Top colour bar */}
              <div className="h-2" style={{ backgroundColor: therapist.color }} />

              <div className="p-6">
                {/* Photo placeholder */}
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundColor: therapist.color }}
                  >
                    {therapist.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{therapist.name}</h3>
                    <p className="text-sm font-medium" style={{ color: therapist.color }}>
                      {therapist.credentials}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{therapist.specialization}</p>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-5 leading-relaxed">{therapist.bio}</p>

                {/* Expertise tags */}
                <div className="mb-5">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {therapist.expertise.map((e) => (
                      <span
                        key={e}
                        className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ backgroundColor: therapist.color + "15", color: therapist.color }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-5 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="font-bold text-gray-900">{therapist.experience}</div>
                    <div className="text-xs text-gray-500">Experience</div>
                  </div>
                  <div className="text-center border-x border-gray-100">
                    <div className="font-bold text-gray-900">{therapist.patients}</div>
                    <div className="text-xs text-gray-500">Patients</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-gray-900">⭐ {therapist.rating}</div>
                    <div className="text-xs text-gray-500">Rating</div>
                  </div>
                </div>

                {/* Languages */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-xs text-gray-500">Speaks:</span>
                  {therapist.languages.map((lang) => (
                    <span key={lang} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                      {lang}
                    </span>
                  ))}
                </div>

                <a
                  href="#booking"
                  className="block text-center py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                  style={{ backgroundColor: therapist.color }}
                >
                  Book with Dr. {therapist.name.split(" ")[1]}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certification badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          {[
            "BPT Certified",
            "MPT Qualified",
            "IAP Member",
            "Bobath Certified",
            "McKenzie Method",
          ].map((cert) => (
            <div
              key={cert}
              className="flex items-center gap-2 bg-[#0369a1]/5 border border-[#0369a1]/20 text-[#0369a1] px-5 py-2.5 rounded-full text-sm font-medium"
            >
              <span className="text-[#059669]">✓</span>
              {cert}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
