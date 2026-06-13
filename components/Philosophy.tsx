"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax: image moves 15% slower than viewport scroll
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-lavender-blush py-32 lg:py-48 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <m.div
            initial={{ y: 40 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="relative z-10"
          >
            <span className="font-inter text-sm font-medium text-[#674846] opacity-100 tracking-widest uppercase mb-6 block">
              Our Philosophy
            </span>
            <blockquote className="font-space text-4xl md:text-5xl lg:text-6xl font-bold text-[#2A1D1C] opacity-100 leading-tight">
              "Architecture is the thoughtful making of space. We craft
              environments that breathe, inspire, and endure."
            </blockquote>
            <p className="font-inter mt-8 text-lg text-[#2A1D1C] opacity-100 leading-relaxed max-w-xl">
              Every line we draw, every material we select, serves a purpose
              beyond aesthetics. We believe in creating spaces that tell
              stories, evoke emotions, and stand as testaments to human
              creativity.
            </p>
          </m.div>

          <m.div
            style={{ y }}
            className="relative h-[500px] lg:h-[700px] overflow-hidden group"
          >
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000"
              alt="Architectural philosophy"
              fill
              className="object-cover hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </m.div>
        </div>
      </div>
    </section>
  );
}
