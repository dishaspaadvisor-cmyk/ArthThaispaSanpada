"use client";

import { useState } from "react";
import Image from "next/image";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { siteConfig } from "@/data/site";

const offerImages = [
  "/images/offers/of1.png",
  "/images/offers/of2.png",
  "/images/offers/of3.png",
];

export default function OfferCards() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section className="bg-[#FFF8FA] py-24">
      <div className="section-shell">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D93F77]">
            Special Offers
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#D93F77] md:text-5xl">
            Exclusive Spa Offers
          </h2>
        </div>

        {/* Images */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {offerImages.map((image, index) => {
            const isActive = activeCard === index;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl shadow-lg transition-all duration-500 hover:shadow-2xl cursor-pointer"
                onClick={() => setActiveCard(isActive ? null : index)}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="relative h-[500px] w-full">
                  <Image
                    src={image}
                    alt={`Spa Offer ${index + 1}`}
                    fill
                    sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw"
                    priority={index === 0}
                    className={`object-cover transition duration-700 ${isActive ? "scale-110" : "group-hover:scale-110"}`}
                  />
                </div>

                <div
                  className={
                    "absolute inset-0 flex items-center justify-center bg-black/60 transition-all duration-500 " +
                    (isActive
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto")
                  }
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="flex flex-col gap-4 px-4 text-center sm:px-0">
                    <a
                      href={siteConfig.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
                    >
                      <FaWhatsapp size={20} />
                      WhatsApp
                    </a>

                    <a
                      href={siteConfig.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D93F77] px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
                    >
                      <FaPhoneAlt size={16} />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}