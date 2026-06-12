"use client";

import { siteConfig } from "@/data/site";

export default function ContactForm() {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg border border-pink-100">
      
      <div className="mb-8 text-center">
        <h3 className="text-3xl font-bold text-[#D93F77]">
          Book Your Appointment
        </h3>

        <p className="mt-3 text-gray-600">
          Fill in your details and contact us directly on WhatsApp for instant booking assistance.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Your Name"
          className="h-14 rounded-xl border border-gray-200 px-4 outline-none transition focus:border-[#D93F77]"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="h-14 rounded-xl border border-gray-200 px-4 outline-none transition focus:border-[#D93F77]"
        />
      </div>

      <input
        type="text"
        placeholder="Preferred Service"
        className="mt-5 h-14 w-full rounded-xl border border-gray-200 px-4 outline-none transition focus:border-[#D93F77]"
      />

      <textarea
        placeholder="Tell us about your preferred date, time, or any special requests..."
        rows={5}
        className="mt-5 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#D93F77]"
      />

      {/* WhatsApp Button Center */}
      <div className="mt-8 flex justify-center">
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex
            items-center
            justify-center
            rounded-full
            bg-[#25D366]
            px-8
            py-4
            text-base
            font-semibold
            text-white
            shadow-lg
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#1EBE5D]
            hover:shadow-xl
          "
        >
          Book via WhatsApp
        </a>
      </div>
    </div>
  );
}