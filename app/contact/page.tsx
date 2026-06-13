"use client";

import { m } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FFF8DC] pt-32 md:pt-48 px-4 sm:px-8 md:px-16 lg:px-32 pb-32">
      <m.h1 
        initial={{ y: 40, opacity: 0.01 }} 
        whileInView={{ y: 0, opacity: 1 }} 
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl sm:text-6xl md:text-8xl font-space text-[#2A1D1C] uppercase tracking-tighter mb-16"
      >
        Contact
      </m.h1>
      
      {/* Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Contact Form */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <h2 className="font-space text-2xl font-bold text-[#2A1D1C] mb-8">Initiate Your Project</h2>
          
          <div className="space-y-6">
            <div>
              <label className="font-space text-xs uppercase tracking-widest text-[#2A1D1C]/60 block mb-2">Name</label>
              <input type="text" className="w-full bg-transparent border-b border-[#2A1D1C]/20 py-3 text-[#2A1D1C] font-inter focus:border-[#674846] focus:outline-none transition-colors" placeholder="Your name" />
            </div>
            <div>
              <label className="font-space text-xs uppercase tracking-widest text-[#2A1D1C]/60 block mb-2">Project Scope</label>
              <select className="w-full bg-transparent border-b border-[#2A1D1C]/20 py-3 text-[#2A1D1C] font-inter focus:border-[#674846] focus:outline-none transition-colors cursor-pointer">
                <option value="">Select project type</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="hospitality">Hospitality</option>
              </select>
            </div>
            <div>
              <label className="font-space text-xs uppercase tracking-widest text-[#2A1D1C]/60 block mb-2">Vision</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-[#2A1D1C]/20 py-3 text-[#2A1D1C] font-inter focus:border-[#674846] focus:outline-none transition-colors resize-none" placeholder="Describe your vision..." />
            </div>
            <button className="font-space text-sm uppercase tracking-widest text-[#FFF8DC] bg-[#2A1D1C] px-8 py-4 hover:bg-[#674846] hover:-translate-y-1 hover:scale-105 transition-all duration-300 ease-out">
              Send Inquiry
            </button>
          </div>
        </m.div>
        
        {/* Right: Trivandrum Spatial Map */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <h2 className="font-space text-2xl font-bold text-[#2A1D1C] mb-8">Trivandrum Office</h2>
          <div className="w-full h-[50vh] relative overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.2964!2d76.9563!3d8.5241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bbd5e0e9b87d%3A0x6b1e5a5e5c5e5e5e!2sTrivandrum%2C%20Kerala!5e0!3m2!1sen!2sin!4v1609459200000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="filter grayscale invert-[90%] contrast-[80%] opacity-80"
            />
          </div>
          <div className="mt-6 space-y-2">
            <p className="font-inter text-[#2A1D1C]/80">The Pavilion, Kuravankonam</p>
            <p className="font-inter text-[#2A1D1C]/60">Kowdiar P.O., Trivandrum 695003</p>
            <p className="font-inter text-[#2A1D1C]/80 mt-4">+91 471 272 8899</p>
          </div>
        </m.div>
      </div>
    </div>
  );
}
