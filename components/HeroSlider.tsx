"use client";

import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import { m } from "framer-motion";
import Image from "next/image";

import "swiper/css";
import "swiper/css/effect-fade";

// ARCHITECTURAL IMAGES - Ultra-premium architectural photography
const slides = [
  {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000",
  },
  {
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000",
  },
  {
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000",
  },
];

export default function HeroSlider() {
  useEffect(() => {
    // Preload images
    slides.forEach((slide) => {
      const img = new window.Image();
      img.src = slide.image;
    });
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Swiper: Images only, z-0, absolute inset-0 */}
      <Swiper
        modules={[EffectFade, Autoplay]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={3000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        loop={true}
        className="absolute inset-0 z-0 h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative h-full w-full">
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt="Architectural masterpiece"
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* DECOUPLED TYPOGRAPHY - OUTSIDE SWIPER LOOP */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-[999] flex flex-col items-center justify-center pointer-events-none px-4">
        <m.h1 
          initial={{ y: 60, clipPath: "inset(100% 0 0 0)" }} 
          animate={{ y: 0, clipPath: "inset(0% 0 0 0)" }} 
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="font-space font-bold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] text-white leading-none tracking-tighter text-center drop-shadow-2xl gpu-accelerate"
          style={{ textShadow: "0 4px 30px rgba(0,0,0,0.9)" }}
        >
          SHAPING LEGACY
        </m.h1>
        <m.p 
          initial={{ y: 40 }} 
          animate={{ y: 0 }} 
          transition={{ duration: 1.5, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="text-sm md:text-xl text-white font-inter mt-6 text-center max-w-xl drop-shadow-lg hover:-translate-y-1 transition-transform duration-300 ease-out gpu-accelerate"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
        >
          Designing architectural masterworks for Trivandrum&apos;s elite.
        </m.p>
      </div>

      {/* CONTINUOUS ROTATING ARCHITECTURAL EMBLEM */}
      <m.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        className="absolute bottom-8 right-8 z-[50] gpu-accelerate"
      >
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-60">
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="0.5"/>
          <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="0.5"/>
          <line x1="50" y1="2" x2="50" y2="98" stroke="white" strokeWidth="0.5"/>
          <line x1="2" y1="50" x2="98" y2="50" stroke="white" strokeWidth="0.5"/>
          <line x1="15" y1="15" x2="85" y2="85" stroke="white" strokeWidth="0.5"/>
          <line x1="85" y1="15" x2="15" y2="85" stroke="white" strokeWidth="0.5"/>
          <circle cx="50" cy="50" r="4" fill="white"/>
        </svg>
      </m.div>
    </section>
  );
}
