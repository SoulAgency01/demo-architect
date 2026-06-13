"use client";

import { m } from "framer-motion";

const articles = [
  {
    date: "01 / 2026",
    title: "The Brutalist Revival",
    excerpt: "Examining the resurgence of raw concrete and uncompromising geometry in contemporary Kerala architecture.",
  },
  {
    date: "12 / 2025",
    title: "Light & Concrete",
    excerpt: "How tropical modernism harnesses natural illumination to transform structural mass into ethereal volume.",
  },
  {
    date: "11 / 2025",
    title: "The Courtyard Principle",
    excerpt: "Ancient wisdom meets contemporary living: reimagining the traditional Kerala nalukettu for modern families.",
  },
];

export default function JournalPage() {
  return (
    <div className="min-h-screen bg-[#FFF8DC] pt-32 md:pt-48 px-4 sm:px-8 md:px-16 lg:px-32 pb-32">
      <m.h1 
        initial={{ y: 40, opacity: 0.01 }} 
        whileInView={{ y: 0, opacity: 1 }} 
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl sm:text-6xl md:text-8xl font-space text-[#2A1D1C] uppercase tracking-tighter mb-20"
      >
        Journal
      </m.h1>
      
      {/* Editorial List */}
      <div className="space-y-0 border-t border-[#2A1D1C]/10">
        {articles.map((article, index) => (
          <m.div 
            key={index}
            initial={{ y: 40, opacity: 0.01 }} 
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className="grid grid-cols-12 gap-8 py-12 border-b border-[#2A1D1C]/10 items-center cursor-pointer group hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 ease-out"
          >
            {/* Massive Date */}
            <div className="col-span-12 md:col-span-3">
              <span className="font-space text-4xl md:text-5xl font-bold text-[#2A1D1C]/30 group-hover:text-[#674846] transition-colors duration-500">
                {article.date}
              </span>
            </div>
            
            {/* Article Content */}
            <div className="col-span-12 md:col-span-9">
              <h2 className="font-space text-2xl md:text-3xl font-bold text-[#2A1D1C] group-hover:text-[#674846] transition-colors duration-500 mb-3">
                {article.title}
              </h2>
              <p className="font-inter text-lg text-[#2A1D1C]/60 leading-relaxed max-w-2xl">
                {article.excerpt}
              </p>
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
}
