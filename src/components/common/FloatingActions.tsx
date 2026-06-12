
import { siteConfig } from "@/data/site";
import { FaWhatsapp } from "react-icons/fa";
export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Call Button */}
      <a
  href={siteConfig.phoneHref}
  aria-label="Call Arth Thai Spa"
  className="
    group
    flex h-16 w-16 items-center justify-center
    rounded-full
    bg-[#EF4D88]
    text-white
    shadow-[0_8px_25px_rgba(239,77,136,0.45)]
    transition-all
    duration-300
    hover:scale-110
    hover:bg-[#D93F77]
  "
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12"
  >
    <path d="M6.62 10.79a15.466 15.466 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.11.37 2.3.57 3.54.57a1 1 0 011 1V20a1 1 0 01-1 1C10.85 21 3 13.15 3 3a1 1 0 011-1h3.49a1 1 0 011 1c0 1.24.2 2.43.57 3.54a1 1 0 01-.24 1.01l-2.2 2.24z" />
  </svg>

  <span className="sr-only">Call</span>
</a>

      {/* WhatsApp Button */}
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Arth Thai Spa"
        className="
          flex h-14 w-14 items-center justify-center
          rounded-full
          bg-[#25D366]
          text-white
          shadow-lg
          transition-all
          duration-300
          hover:scale-110
          hover:shadow-xl
        "
      >
       <FaWhatsapp size={28} />
      </a>
    </div>
  );
}