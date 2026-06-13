"use client";

import { m } from "framer-motion";
import { useState } from "react";

const services = [
  {
    number: "01",
    title: "Master Planning",
    description: "We design the DNA of communities. Our master planning expertise spans urban districts, resort developments, and integrated townships that balance density with breathing room. Every plan anticipates growth while preserving the essential character of place.",
  },
  {
    number: "02",
    title: "Interior Architecture",
    description: "The threshold between building and inhabitation. Our interior work treats space as sculpted volume—where materials speak, light choreographs experience, and every junction is an opportunity for revelation. We create interiors that calm or stimulate as intended.",
  },
  {
    number: "03",
    title: "Landscape Integration",
    description: "Architecture extends beyond walls. Our landscape practice considers terrain, hydrology, and indigenous ecology to create outdoor rooms that complement built form. From intimate courtyards to expansive estates, we shape land with the same rigor as structure.",
  },
];

export default function ServicesPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#FFF8DC] pt-32 md:pt-48 px-4 sm:px-8 md:px-16 lg:px-32 pb-32">
      <m.h1 
        initial={{ y: 40, opacity: 0.01 }} 
        whileInView={{ y: 0, opacity: 1 }} 
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl sm:text-6xl md:text-8xl font-space text-[#2A1D1C] uppercase tracking-tighter mb-20"
      >
        Services
      </m.h1>
      
      {/* Monolith List */}
      <div className="space-y-0">
        {services.map((service, index) => (
          <m.div 
            key={index}
            initial={{ y: 40, opacity: 0.01 }} 
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className="border-t border-[#2A1D1C]/10"
          >
            <button 
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full py-8 flex items-center justify-between group cursor-pointer hover:-translate-y-1 hover:scale-[1.01] transition-all duration-300 ease-out"
            >
              <div className="flex items-center gap-8">
                <span className="font-space text-5xl md:text-6xl font-bold text-[#2A1D1C]/20 group-hover:text-[#674846] transition-colors duration-500">
                  {service.number}
                </span>
                <h2 className="font-space text-2xl md:text-3xl font-bold text-[#2A1D1C] group-hover:text-[#674846] transition-colors duration-500">
                  {service.title}
                </h2>
              </div>
              <span className="font-space text-2xl text-[#2A1D1C]/40 group-hover:text-[#674846] transition-all duration-500 transform">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>
            
            {/* Accordion Content */}
            <m.div
              initial={false}
              animate={{ 
                height: openIndex === index ? "auto" : 0,
                opacity: openIndex === index ? 1 : 0
              }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="overflow-hidden"
            >
              <div className="pb-8 pl-20 md:pl-28 max-w-3xl">
                <p className="font-inter text-lg text-[#2A1D1C]/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </m.div>
          </m.div>
        ))}
        <div className="border-t border-[#2A1D1C]/10" />
      </div>
    </div>
  );
}
