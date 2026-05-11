"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";

const coverageTypes = [
  "Auto Insurance",
  "Home Insurance",
  "Life Insurance",
  "Health Insurance",
  "Business Insurance",
  "Travel Insurance",
  "Bundle / Multiple",
  "Not Sure Yet",
];

const inputClass = "w-full px-4 py-3 border-2 border-black bg-white focus:border-[#1B3A6B] outline-none text-sm font-medium transition";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", coverage: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="border-2 border-black bg-[#1B3A6B] text-white p-8" style={{ boxShadow: "5px 5px 0 #0D0D0D" }}>
              <h3 className="text-sm font-black uppercase tracking-widest text-[#F5A623] mb-6">Contact Information</h3>
              <div className="flex flex-col gap-5">
                {[
                  { icon: Phone, label: "Phone", value: "1-800-555-1234", sub: "Available 24/7" },
                  { icon: Mail, label: "Email", value: "support@kluginsurance.com", sub: "Reply within 1 hour" },
                  { icon: MapPin, label: "Headquarters", value: "100 Klug Tower, Suite 500", sub: "New York, NY 10001" },
                ].map(({ icon: Icon, label, value, sub }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 border-2 border-white/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#F5A623]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-0.5">{label}</div>
                      <div className="font-bold text-sm">{value}</div>
                      <div className="text-xs text-blue-300">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-black bg-amber-50 p-6" style={{ boxShadow: "5px 5px 0 #F5A623" }}>
              <h4 className="font-black text-[#0D0D0D] uppercase tracking-tight text-sm mb-3">Why get a quote?</h4>
              <ul className="text-sm text-gray-700 flex flex-col gap-2">
                {["100% free, no obligation", "Personalized to your needs", "Response within 1 hour", "Best price guarantee"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 border-2 border-black bg-[#F5A623] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="border-2 border-green-600 bg-green-50 p-12 text-center" style={{ boxShadow: "5px 5px 0 #16a34a" }}>
                <div className="w-16 h-16 border-2 border-black bg-[#F5A623] flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-2xl font-black text-green-800 uppercase tracking-tight mb-2">Quote Request Sent!</h3>
                <p className="text-green-700 text-sm break-words">
                  Thank you, {form.name}! A Klug Insurance specialist will contact you at {form.email} within 1 business hour.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card-brutal bg-white p-8 flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Smith" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="jane@example.com" className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">Phone Number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">
                      Coverage Type <span className="text-red-500">*</span>
                    </label>
                    <select name="coverage" required value={form.coverage} onChange={handleChange} className={`${inputClass} bg-white`}>
                      <option value="">Select coverage...</option>
                      {coverageTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">Message / Additional Details</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder="Tell us a bit about your coverage needs..."
                    className={`${inputClass} resize-none`} />
                </div>
                <button type="submit" className="btn-brutal bg-[#1B3A6B] text-white justify-center">
                  <Send className="w-4 h-4" />
                  Request My Free Quote
                </button>
                <p className="text-xs text-center text-gray-400">
                  By submitting, you agree to our{" "}
                  <a href="#" className="underline hover:text-[#1B3A6B] font-bold">Privacy Policy</a>.
                  We never share your data with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
