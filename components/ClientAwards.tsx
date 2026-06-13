"use client";

import { m } from "framer-motion";

const awards = [
  "Winner: Kerala State Design Award 2024",
  "Featured: Architectural Digest India",
  "Gold: IGBC Platinum Certification",
  "Winner: Dubai Design Week 2023",
  "Honoree: Wallpaper* Architects Directory",
  "Excellence: Indian Institute of Architects",
];

const testimonials = [
  {
    quote: "Atelier didn't just design our home—they sculpted our daily experience. Every dawn feels curated.",
    author: "Rajesh Nair",
    role: "The Pavilion House, Trivandrum",
  },
  {
    quote: "Their attention to how light moves through a room is almost obsessive. The result is pure magic.",
    author: "Sarah Al-Rashid",
    role: "Marina Residence, Dubai",
  },
];

export default function ClientAwards() {
  return (
    <section className="py-32 bg-lavender-blush overflow-hidden">
      {/* Awards Marquee */}
      <div className="relative">
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="py-8 border-y border-espresso/10"
        >
          <m.div
            animate={{ x: [0, -1920] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-16 whitespace-nowrap"
          >
            {[...awards, ...awards, ...awards].map((award, index) => (
              <span
                key={index}
                className="font-inter text-lg md:text-xl text-espresso/40 tracking-wider"
              >
                {award}
                <span className="mx-8 text-rose-ebony/30">•</span>
              </span>
            ))}
          </m.div>
        </m.div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-32">
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-rose-ebony tracking-widest uppercase font-inter">
            Client Perspectives
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-bold text-espresso mt-4">
            Words From Those We Serve
          </h2>
        </m.div>

        <div className="grid md:grid-cols-2 gap-16">
          {testimonials.map((testimonial, index) => (
            <m.blockquote
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 1,
                ease: [0.76, 0, 0.24, 1],
                delay: index * 0.2,
              }}
              className="relative"
            >
              <span className="absolute -top-8 -left-4 font-space text-8xl text-rose-ebony/10">
                &ldquo;
              </span>
              <p className="font-space text-2xl md:text-3xl font-medium text-espresso leading-relaxed relative z-10">
                {testimonial.quote}
              </p>
              <footer className="mt-8 pt-8 border-t border-espresso/10">
                <cite className="not-italic">
                  <span className="font-inter font-medium text-espresso">
                    {testimonial.author}
                  </span>
                  <span className="font-inter text-espresso/60 block mt-1">
                    {testimonial.role}
                  </span>
                </cite>
              </footer>
            </m.blockquote>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <m.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="max-w-7xl mx-auto px-6 lg:px-8 mt-32"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-16 border-t border-espresso/10">
          <div className="text-center">
            <span className="font-space text-5xl md:text-6xl font-bold text-rose-ebony">
              37
            </span>
            <p className="font-inter text-sm text-espresso/60 mt-3 tracking-wider uppercase">
              Years of Excellence
            </p>
          </div>
          <div className="text-center">
            <span className="font-space text-5xl md:text-6xl font-bold text-rose-ebony">
              400+
            </span>
            <p className="font-inter text-sm text-espresso/60 mt-3 tracking-wider uppercase">
              Masterworks Completed
            </p>
          </div>
          <div className="text-center">
            <span className="font-space text-5xl md:text-6xl font-bold text-rose-ebony">
              28
            </span>
            <p className="font-inter text-sm text-espresso/60 mt-3 tracking-wider uppercase">
              Design Awards
            </p>
          </div>
          <div className="text-center">
            <span className="font-space text-5xl md:text-6xl font-bold text-rose-ebony">
              3
            </span>
            <p className="font-inter text-sm text-espresso/60 mt-3 tracking-wider uppercase">
              Global Studios
            </p>
          </div>
        </div>
      </m.div>
    </section>
  );
}
