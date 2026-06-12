import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { navItems, siteConfig } from "@/data/site";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/arththaispa.sanpada/?hl=en",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61578834628092",
    icon: FaFacebookF,
  },
//   {
//     name: "YouTube",
//     href: "https://youtube.com",
//     icon: FaYoutube,
//   },
//   {
//     name: "Pinterest",
//     href: "https://pinterest.com",
//     icon: FaPinterestP,
//   },
  {
    name: "Twitter",
    href: "https://twitter.com/arth_spa",
    icon: FaXTwitter,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#F8D3E1] bg-gradient-to-br from-[#FFF4F8] via-[#FFEAF2] to-[#FFE2EC] pb-24 pt-20 text-[#4A2A36] sm:pb-10">
      <div className="section-shell grid gap-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        {/* Brand */}
        <div>
          <div className="relative h-20 w-[250px] overflow-hidden">
            <Image
              src="/logo2.webp"
              alt="Arth Thai Spa logo"
              fill
              sizes="250px"
              className="object-contain"
            />
          </div>

          <span className="sr-only">{siteConfig.name}</span>

          <p className="mt-6 max-w-md text-base leading-8 text-[#5A3948]">
            Experience authentic Thai wellness therapies, relaxing massage
            treatments, and a peaceful sanctuary designed to refresh your body,
            calm your mind, and restore your natural balance.
          </p>

          {/* Social Media */}
          <div className="mt-8 flex flex-wrap gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="
                    flex h-12 w-12 items-center justify-center
                    rounded-full
                    border border-[#F3D4E0]
                    bg-white
                    text-[#EF4D88]
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-[#EF4D88]
                    hover:text-white
                    hover:shadow-lg
                  "
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-[#D93F77]">
            Quick Links
          </h3>

          <div className="mt-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="
                  text-base
                  font-medium
                  text-[#5A3948]
                  transition-all
                  duration-300
                  hover:translate-x-1
                  hover:text-[#EF4D88]
                "
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold text-[#D93F77]">
            Contact Us
          </h3>

          <div className="mt-6 flex flex-col gap-4 text-base text-[#5A3948]">
            <a
              href={siteConfig.phoneHref}
              className="font-medium transition-colors hover:text-[#EF4D88]"
            >
              📞 {siteConfig.phoneDisplay}
            </a>

            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="font-medium transition-colors hover:text-[#25D366]"
            >
              💬 {siteConfig.whatsappDisplay}
            </a>

            <p>📍 {siteConfig.address}</p>

            <p>🕒 {siteConfig.hours}</p>

            <p>✉️ {siteConfig.email}</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="section-shell mt-14 border-t border-[#EF4D88]/15 pt-6">
        <div className="flex flex-col items-center justify-between gap-4 text-center text-base text-[#6A4A58] md:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#EF4D88]">
              Arth Thai Spa
            </span>
            . All Rights Reserved.
          </p>

          <p>
            Designed with{" "}
            <span className="text-[#EF4D88]">♥</span> for relaxation &
            wellness
          </p>
        </div>
      </div>
    </footer>
  );
}