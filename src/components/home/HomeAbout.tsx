import Image from "next/image";
import { siteConfig } from "@/data/site";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

export default function HomeAbout() {
  return (
    <section className="bg-[#FFF8FA] py-16 md:py-24">
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div>
            <span className="inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-[#D93F77]">
              About Us
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#D93F77] sm:text-4xl md:text-5xl">
              About Arth Thai Spa
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
              Experience authentic Thai wellness and rejuvenation at Arth Thai
              Spa. Our skilled therapists provide personalized treatments
              designed to help you relax, restore balance, and escape the
              stresses of everyday life.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600 md:text-lg">
              Combining traditional Thai healing techniques with modern spa
              therapies, we create a peaceful and memorable wellness experience
              for every guest who visits us.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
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
                  hover:bg-[#1EA952]
                  hover:shadow-xl
                "
              >
                <FaWhatsapp size={20} />
                WhatsApp
              </a>

              <a
                href={siteConfig.phoneHref}
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  bg-[#D93F77]
                  px-8
                  py-4
                  text-base
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#C72C6F]
                  hover:shadow-xl
                "
              >
                <FaPhoneAlt size={16} />
                Call Now
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            {/* Decorative Glow */}
            <div className="absolute -left-5 -top-5 h-24 w-24 rounded-full bg-pink-200/40 blur-3xl sm:h-32 sm:w-32" />
            <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-pink-300/30 blur-3xl sm:h-40 sm:w-40" />

            {/* Image Container */}
            <div
              className="
                relative
                mx-auto
                h-[320px]
                w-full
                overflow-hidden
                rounded-3xl
                shadow-2xl
                sm:h-[400px]
                md:h-[450px]
                lg:h-[500px]
                lg:max-w-[550px]
              "
            >
              <Image
                src="/images/other/about2.png"
                alt="Arth Thai Spa - Authentic Thai Massage in Navi Mumbai"
                fill
                priority
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover object-center transition duration-700 hover:scale-105"
              />
            </div>

            {/* Floating Info Card */}
            <div
              className="
                absolute
                bottom-4
                left-4
                right-4
                rounded-2xl
                bg-white/95
                px-4
                py-3
                shadow-lg
                backdrop-blur
                sm:left-6
                sm:right-auto
                sm:px-6
                sm:py-4
              "
            >
              <h3 className="text-lg font-bold text-[#D93F77] sm:text-xl">
                Arth Thai Spa
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Premium Thai Massage & Wellness
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}