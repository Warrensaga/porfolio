import React, { useState } from 'react';
import { motion } from 'motion/react';
import { waLink } from '../utils/whatsapp';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.businessName) {
      alert("Please fill in your name and business name.");
      return;
    }

    const messageString = `Hi Warren,
My name is ${formData.name}.
I run ${formData.businessName}.
My phone: ${formData.phone || 'Not provided'}
Message: ${formData.message || "I'd like to talk about a custom website design."}`;

    window.open(waLink(messageString), "_blank");
  };

  return (
    <section className="bg-surface py-24 px-6 border-b border-border" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column — Direct Contact */}
          <div className="lg:col-span-5 flex flex-col space-y-6 md:space-y-8" id="contact-left">
            <span className="font-mono text-xs md:text-sm text-accent tracking-widest font-semibold uppercase">
              [ CONTACT ME ]
            </span>
            <h2 className="font-display font-bold text-white text-3.5xl md:text-[44px] leading-tight tracking-tight">
              Ready to get online?
            </h2>
            <p className="font-serif italic text-muted text-lg md:text-[20px] leading-relaxed">
              "WhatsApp me your business name and what you need. I'll reply within the hour."
            </p>

            {/* Direct WhatsApp Action Button */}
            <div className="pt-4">
              <a
                href={waLink("Hi Warren, I'd like a website for my business")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-3 bg-accent hover:bg-white text-black font-display font-extrabold text-center py-4 px-6 tracking-wide transition-all duration-300 rounded-[2px] shadow-lg"
                id="contact-whatsapp-direct"
              >
                <span>🟢</span>
                <span>Chat With Warren on WhatsApp →</span>
              </a>
            </div>

            {/* Support metrics */}
            <div className="flex flex-col space-y-3 pt-6 font-mono text-xs md:text-sm text-muted uppercase tracking-widest" id="contact-metrics">
              <div className="flex items-center space-x-3">
                <span className="text-accent text-base">📱</span>
                <span>+254 718 087 085</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-accent text-base">📍</span>
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Right Column — Elegant Consultation Form */}
          <div className="lg:col-span-7" id="contact-right">
            <div className="bg-black border border-border p-8 md:p-10 rounded-[2px]">
              
              <h3 className="font-display font-semibold text-white text-xl md:text-2xl mb-8 flex items-center justify-between">
                <span>Start Free Quote</span>
                <span className="font-mono text-xs text-accent font-normal uppercase tracking-widest">[ ESTIMATE ]</span>
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col space-y-8" id="contact-form">
                
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="font-mono text-[11px] text-muted uppercase tracking-wider">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className="bg-transparent border-b border-white/20 focus:border-accent text-white pb-2 outline-none font-sans text-sm md:text-base placeholder-white/10 transition-colors"
                  />
                </div>

                {/* Business Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="businessName" className="font-mono text-[11px] text-muted uppercase tracking-wider">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    required
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Sunshine Traders"
                    className="bg-transparent border-b border-white/20 focus:border-accent text-white pb-2 outline-none font-sans text-sm md:text-base placeholder-white/10 transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="phone" className="font-mono text-[11px] text-muted uppercase tracking-wider">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0718087085"
                    className="bg-transparent border-b border-white/20 focus:border-accent text-white pb-2 outline-none font-sans text-sm md:text-base placeholder-white/10 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="font-mono text-[11px] text-muted uppercase tracking-wider">
                    Tell me about your business & requirements
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="e.g. I need an e-commerce catalog for luxury items with WhatsApp integration..."
                    className="bg-transparent border-b border-white/20 focus:border-accent text-white pb-2 outline-none font-sans text-sm md:text-base placeholder-white/10 transition-colors resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-accent hover:bg-white text-black font-display font-extrabold text-center py-4 px-6 tracking-wide transition-all duration-300 rounded-[2px] cursor-pointer"
                    id="contact-form-submit"
                  >
                    Send Message →
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
