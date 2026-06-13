"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function LuxuryCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Background morphs from Cornsilk to Deep Slate as you scroll through
  const bgColor = useTransform(
    scrollYProgress,
    [0.2, 0.5],
    ["#FFF8DC", "#1c1c1c"]
  );

  return (
    <m.section
      ref={sectionRef}
      style={{ backgroundColor: bgColor }}
      className="py-40 px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 left-20 w-64 h-64 border border-cornsilk/10 rounded-full"
        />
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.3 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-20 right-20 w-96 h-96 border border-cornsilk/10 rounded-full"
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Small Label */}
        <m.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="inline-block font-inter text-sm tracking-[0.3em] uppercase text-cornsilk/60 mb-8"
        >
          Begin Your Journey
        </m.span>

        {/* Main Headline */}
        <m.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          className="font-space text-5xl md:text-7xl lg:text-8xl font-bold text-cornsilk leading-[0.95] tracking-tight"
        >
          Your Legacy
          <br />
          <span className="text-rose-ebony">Awaits Form</span>
        </m.h2>

        {/* Subtext */}
        <m.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
          className="font-inter text-lg md:text-xl text-cornsilk/70 mt-10 max-w-2xl mx-auto leading-relaxed"
        >
          Every monumental structure begins with a single conversation. 
          Let us discover what enduring architecture means for you.
        </m.p>

        {/* CTA Button */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="mt-16"
        >
          <a
            href="/contact"
            className="group relative inline-flex items-center justify-center"
          >
            {/* Button Border Animation */}
            <span className="absolute inset-0 border border-cornsilk/30 transition-all duration-700 ease-out group-hover:border-cornsilk group-hover:scale-110" />
            <span className="absolute inset-0 border border-cornsilk/20 scale-125 transition-all duration-700 ease-out group-hover:scale-150 group-hover:border-cornsilk/0" />
            
            {/* Button Content */}
            <span className="relative px-12 py-6 font-inter text-sm tracking-[0.2em] uppercase text-cornsilk bg-transparent transition-colors duration-500 group-hover:bg-cornsilk group-hover:text-[#1c1c1c]">
              Initiate Your Legacy
            </span>
          </a>
        </m.div>

        {/* Trust Indicators */}
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-20 flex flex-wrap justify-center gap-8 text-cornsilk/40 font-inter text-xs tracking-wider uppercase"
        >
          <span>Trivandrum Studio</span>
          <span>•</span>
          <span>Dubai Office</span>
          <span>•</span>
          <span>London Atelier</span>
        </m.div>
      </div>
    </m.section>
  );
}
