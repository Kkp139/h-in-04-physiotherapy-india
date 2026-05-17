"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function BookingForm() {
  const [form, setForm] = useState({ name: "", phone: "", condition: "", type: "Clinic Visit", date: "", time: "" });

  const waMsg = `Hi ActiveCare Physio,%0AName: ${form.name}%0APhone: ${form.phone}%0ACondition: ${form.condition}%0AType: ${form.type}%0ADate: ${form.date}%0ATime: ${form.time}`;

  return (
    <section className="py-20 bg-gradient-to-br from-[#f0f9ff] to-white" id="booking">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0c4a6e] mb-4">Book Your Appointment</h2>
          <p className="text-slate-600">Fill in your details and our team will confirm your slot within 30 minutes.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }} className="bg-white rounded-3xl shadow-lg border border-blue-100 p-8">
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0369a1] focus:ring-2 focus:ring-[#0369a1]/20" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone / WhatsApp *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0369a1] focus:ring-2 focus:ring-[#0369a1]/20" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Condition / Reason for Visit *</label>
            <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0369a1]" value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })}>
              <option value="">Select condition</option>
              <option>Back Pain / Spine</option>
              <option>Knee / Hip Pain</option>
              <option>Sports Injury</option>
              <option>Post-Surgery Rehab</option>
              <option>Shoulder / Neck Pain</option>
              <option>Neurological Rehab</option>
              <option>Other</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mb-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Consultation Type</label>
              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0369a1]" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option>Clinic Visit</option>
                <option>Home Visit</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Date</label>
              <input type="date" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0369a1]" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Time</label>
              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0369a1]" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}>
                <option>Morning 9–12pm</option>
                <option>Afternoon 12–4pm</option>
                <option>Evening 4–7pm</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href={`https://wa.me/919876543210?text=${waMsg}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#20bc5a] text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-green-200">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Book via WhatsApp
            </a>
            <button className="flex-1 bg-[#0369a1] hover:bg-[#0c4a6e] text-white py-4 rounded-xl font-bold text-base transition-all">
              Submit Request
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
