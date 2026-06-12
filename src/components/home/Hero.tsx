"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

const heroSlides = [
  {
    image: "/images/hero/1.jpg",
    title: "Expert Staff Available",
    subtitle: "Experience The Best Thai Spa In Navi Mumbai",
  },
  {
    image: "/images/hero/2.jpg",
    title: "Relax Your Body & Mind",
    subtitle: "Authentic Thai Massage Designed For Total Wellness",
  },
  {
    image: "/images/hero/3.jpg",
    title: "Luxury Spa Experience",
    subtitle: "Refresh, Rejuvenate & Restore Your Inner Balance",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Slider */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="section-shell text-center">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#f2c69c]">
              Welcome To Arth Thai Spa
            </p>

            <h1
              className="
                font-serif
                text-4xl
                font-bold
                leading-tight
                text-white
                transition-all
                duration-500
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
              "
            >
              {heroSlides[currentSlide].title}
            </h1>

            <p
              className="
                mx-auto
                mt-6
                max-w-3xl
                text-lg
                text-white/90
                transition-all
                duration-500
                md:text-xl
              "
            >
              {heroSlides[currentSlide].subtitle}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#25D366]
                  px-8
                  py-4
                  text-lg
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:bg-[#1EA952]
                "
              >
                WhatsApp
              </a>

              <a
                href={siteConfig.phoneHref}
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#21496A]
                  px-8
                  py-4
                  text-lg
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:bg-[#18344D]
                "
              >
                Call Now
              </a>
            </div>

            {/* Slider Dots */}
            <div className="mt-12 flex justify-center gap-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-10 bg-[#EF4D88]"
                      : "w-3 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
    </section>
  );
}