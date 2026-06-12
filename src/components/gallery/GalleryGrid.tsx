"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import SectionTitle from "@/components/common/SectionTitle";
import { galleryItems } from "@/data/gallery";

import "swiper/css";

export default function GalleryGrid() {
  return (
    <section className="bg-background py-20">
      <div className="section-shell">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle
            eyebrow="GALLERY"
            title="A Look Inside The Spa"
            description="We have all kinds of spa & massage services in Sanpada tailored to suit your wellness needs."
          />
        </div>

        {/* Mobile Slider */}
        <div className="mt-12 block md:hidden">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1.15}
            spaceBetween={16}
            centeredSlides={false}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
          >
            {galleryItems.map((item, index) => (
              <SwiperSlide key={index}>
                <article className="group overflow-hidden rounded-3xl bg-white shadow-lg">
                  <div
                    className="h-72 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${item.image})`,
                    }}
                  />
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <article
              key={index}
              className="
                group
                overflow-hidden
                rounded-3xl
                bg-white
                shadow-md
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-2xl
              "
            >
              <div
                className="h-80 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}