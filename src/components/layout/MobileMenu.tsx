"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { navItems, siteConfig } from "@/data/site";

export default function MobileMenu({
  currentPath,
}: {
  currentPath?: string;
}) {
  const [open, setOpen] = useState(false);

  const getLinkClass = (href: string) => {
    const active =
      href === "/"
        ? currentPath === "/"
        : currentPath?.startsWith(href);

    return `rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
      active
        ? "bg-pink-50 text-[#D93F77]"
        : "text-gray-700 hover:bg-pink-50 hover:text-[#D93F77]"
    }`;
  };

  return (
    <div className="lg:hidden">
      {/* Toggle Button */}
      <button
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation menu"
        onClick={() => setOpen((value) => !value)}
        className="
          flex h-11 w-11 items-center justify-center
          rounded-xl border border-pink-100
          bg-white shadow-sm
          transition-all duration-300
          hover:border-[#D93F77]
          hover:text-[#D93F77]
        "
      >
        {open ? (
          <HiX size={24} />
        ) : (
          <HiOutlineMenuAlt3 size={24} />
        )}
      </button>

      {/* Mobile Menu */}
      <div
        className={`absolute left-4 right-4 top-24 z-50 overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-2xl transition-all duration-300 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <div className="p-5">
          {/* Navigation */}
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={getLinkClass(item.href)}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-pink-100 pt-5">
            <a
              href={siteConfig.phoneHref}
              className="
                flex items-center justify-center
                rounded-xl
                bg-[#D93F77]
                px-4 py-3
                text-sm font-semibold
                text-white
                transition
                hover:bg-[#C72C6F]
              "
            >
              Call Now
            </a>

            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="
                flex items-center justify-center
                rounded-xl
                bg-[#25D366]
                px-4 py-3
                text-sm font-semibold
                text-white
                transition
                hover:bg-[#1EA952]
              "
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}