import Image from "next/image";
import { siteConfig } from "@/data/site";
import type { Service } from "@/types";

export default function ServiceCard({
  service,
}: {
  service: Service;
}) {
  return (
    <article
      className="
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-[#F5D9E5]
        bg-white
        shadow-sm
      "
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
          className="object-cover"
        />

        <div
          className="
            absolute
            left-4
            top-4
            rounded-full
            bg-white/95
            px-4
            py-2
            text-xs
            font-semibold
            uppercase
            tracking-wider
            text-[#EF4D88]
            backdrop-blur
          "
        >
          {service.duration}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-3 text-2xl font-bold text-[#222]">
          {service.title}
        </h3>

        <p className="mb-6 leading-7 text-[#666]">
          {service.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-auto flex gap-3">
          <a
            href={siteConfig.phoneHref}
            className="
              flex-1
              rounded-xl
              border
              border-[#EF4D88]
              px-4
              py-3
              text-center
              text-sm
              font-semibold
              text-[#EF4D88]
              transition-all
              duration-300
              hover:scale-105
              hover:bg-[#EF4D88]
              hover:text-white
            "
          >
            Call Now
          </a>

          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="
              flex-1
              rounded-xl
              bg-[#25D366]
              px-4
              py-3
              text-center
              text-sm
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:bg-[#1EA952]
            "
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}