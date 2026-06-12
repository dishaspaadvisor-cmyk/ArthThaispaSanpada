"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import TestimonialCard from "@/components/common/TestimonialCard";
import { testimonials } from "@/data/testimonials";

import "swiper/css";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF7FA] via-white to-[#FFF7FA] py-24">
      {/* Background Glow Effects */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-pink-100/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-pink-200/30 blur-3xl" />

      <div className="section-shell relative z-10">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-[#D93F77]">
            Guest Reviews
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#D93F77] md:text-5xl">
            What Our Clients Say
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Discover why our guests trust Arth Thai Spa for relaxation,
            rejuvenation, and authentic Thai wellness experiences in Navi
            Mumbai.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="mt-16">
          <Swiper
            modules={[Autoplay]}
            loop
            grabCursor
            speed={6000}
            spaceBetween={24}
            autoplay={{
              delay: 1,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 1.2,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={`${testimonial.name}-${index}`}>
                <div className="py-4">
                  <TestimonialCard testimonial={testimonial} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}