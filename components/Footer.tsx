export default function Footer() {
  return (
    <footer className="bg-[#0c4a6e] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">ActiveCare Physio</h3>
            <p className="text-blue-200 text-sm mb-4">BPT & MPT Qualified Physiotherapists | Ahmedabad</p>
            <p className="text-blue-300 text-xs leading-relaxed">Reg. No. PT-GJ-2015-4521 | Gujarat Physiotherapy Council</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Conditions Treated</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              {["Back & Spine Pain","Knee & Hip Pain","Sports Injuries","Post-Surgery Rehab","Shoulder & Neck","Neurological Rehab"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              {["Manual Therapy","Electrotherapy","Laser Therapy","Home Visits","Corporate Wellness","Paediatric Physio"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li>📍 42 Prahladnagar Road, Ahmedabad</li>
              <li>📍 15 Ghodasar Main Road, Ahmedabad</li>
              <li>📞 +91 98765 43210</li>
              <li>💬 WhatsApp for appointments</li>
              <li>⏰ Mon–Sat: 8am–8pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 pt-8">
          <p className="text-blue-300 text-xs leading-relaxed mb-4">
            ActiveCare Physiotherapy & Rehabilitation Center, Ahmedabad — Expert physiotherapy for back pain, knee pain, sports injuries, post-surgery rehabilitation and chronic pain management. BPT MPT qualified therapists offering in-clinic and home visit physiotherapy across Ahmedabad, Gandhinagar and surrounding areas in Gujarat.
          </p>
          <p className="text-blue-400 text-xs">© 2024 ActiveCare Physiotherapy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
