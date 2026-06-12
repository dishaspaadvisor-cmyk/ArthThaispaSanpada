"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export default function PromoPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-label="Spa booking popup"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 shadow-2xl shadow-black/20 sm:p-8">
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close popup"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FDF2F8] text-[#8B5CF6] transition hover:bg-[#FCE7F3]"
        >
          <span className="text-xl font-bold leading-none">×</span>
        </button>

        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#B91C7A]">Arth Thai Spa</p>
          <h2 className="text-3xl font-semibold text-[#340D5E] sm:text-4xl">20% OFF</h2>
          <p className="mx-auto max-w-sm text-base text-[#5B3E5A]">
            Book now and save 20% on all services.
          </p>
        </div>

        <div className="mt-6 grid gap-4">
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-500/20 transition hover:bg-[#1EBE5D]"
          >
            WhatsApp
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-[#EAB8C6] bg-white px-5 py-3 text-sm font-semibold text-[#D93F77] transition hover:bg-pink-50"
          >
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
