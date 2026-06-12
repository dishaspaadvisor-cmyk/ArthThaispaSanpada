"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "@/components/layout/MobileMenu";
import { navItems, siteConfig } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();

  const getLinkClass = (href: string) => {
    const active =
      href === "/" ? pathname === "/" : pathname?.startsWith(href);

    return `
      relative text-sm font-semibold tracking-wide transition-all duration-300
      ${
        active
          ? "text-[#D93F77]"
          : "text-[#6f5563] hover:text-[#D93F77]"
      }
      after:absolute after:left-0 after:-bottom-2 after:h-[2px]
      after:bg-[#D93F77] after:transition-all after:duration-300
      ${active ? "after:w-full" : "after:w-0 hover:after:w-full"}
    `;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-pink-100 bg-white/95 backdrop-blur-md shadow-sm">
      <nav className="section-shell flex h-24 items-center justify-between gap-8">
        
        {/* Logo */}
        <Link
          href="/"
          aria-label="Arth Thai Spa Home"
          className="flex items-center"
        >
          <div className="relative h-14 w-[190px] sm:h-16 sm:w-[220px]">
            <Image
              src="/logo2.webp"
              alt="Arth Thai Spa Logo"
              fill
              sizes="(max-width: 640px) 140px, 220px"
              priority
              className="object-contain"
            />
          </div>

          <span className="sr-only">{siteConfig.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={getLinkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          
          {/* Phone */}
          <a
            href={siteConfig.phoneHref}
            className="
              rounded-full
              border
              border-pink-200
              px-4
              py-2
              text-sm
              font-semibold
              text-[#D93F77]
              transition-all
              duration-300
              hover:border-[#D93F77]
              hover:bg-pink-50
            "
          >
            {siteConfig.phoneDisplay}
          </a>

          {/* WhatsApp */}
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              bg-[#25D366]
              px-6
              py-2.5
              text-sm
              font-semibold
              text-white
              shadow-md
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#1EBE5D]
              hover:shadow-lg
            "
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu */}
        <MobileMenu currentPath={pathname} />
      </nav>
    </header>
  );
}