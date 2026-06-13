"use client";
import { m } from "framer-motion";

export default function CTA() {
  return (
    <m.section 
      initial={{ y: 100 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      className="relative w-full min-h-[60vh] bg-[#1a1211] flex flex-col items-center justify-center px-4 md:px-16 py-24 overflow-hidden z-[50]"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-space text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase text-[#FFF8DC] tracking-tight leading-none">
          Initiate Your Commission
        </h2>
        <p className="font-inter text-lg md:text-xl text-[#FFF8DC]/90 mt-6 max-w-2xl mx-auto leading-relaxed">
          Secure your position on our architectural docket.
        </p>
        <div className="mt-10">
          <a 
            href="/contact"
            className="inline-block px-10 py-4 bg-[#FFF8DC] text-[#1a1211] font-space uppercase tracking-widest text-sm hover:bg-white hover:-translate-y-1 hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate"
          >
            Begin Dialogue
          </a>
        </div>
      </div>
    </m.section>
  );
}
