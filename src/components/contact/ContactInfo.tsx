import SectionTitle from "@/components/common/SectionTitle";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/data/site";

export default function ContactInfo() {
  return (
    <section className="bg-[#fffaf8] py-24">
      <div className="section-shell">
        
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <SectionTitle
            eyebrow="Book Now"
            title="Fast Contact for Massage Appointments"
            description="Reach out instantly via phone or WhatsApp and schedule your relaxing spa experience today."
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          
          {/* Left Side Contact Cards */}
          <div className="space-y-5">
            
            {/* Call Card */}
            <a
              href={siteConfig.phoneHref}
              className="
                block rounded-3xl border border-pink-100
                bg-white p-6 shadow-md transition-all duration-300
                hover:-translate-y-1 hover:border-[#D93F77]
                hover:shadow-xl
              "
            >
              <div className="mb-3 text-3xl">📞</div>

              <span className="text-sm font-semibold uppercase tracking-wider text-[#D93F77]">
                Call Us
              </span>

              <p className="mt-3 text-xl font-bold text-gray-900">
                {siteConfig.phoneDisplay}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Speak directly with our team.
              </p>
            </a>

            {/* WhatsApp Card */}
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="
                block rounded-3xl border border-green-100
                bg-white p-6 shadow-md transition-all duration-300
                hover:-translate-y-1 hover:border-[#25D366]
                hover:shadow-xl
              "
            >
              <div className="mb-3 text-3xl">💬</div>

              <span className="text-sm font-semibold uppercase tracking-wider text-[#25D366]">
                WhatsApp
              </span>

              <p className="mt-3 text-xl font-bold text-gray-900">
                {siteConfig.whatsappDisplay}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Quick replies and appointment booking.
              </p>
            </a>

            {/* Location Card */}
            <div
              className="
                rounded-3xl border border-pink-100
                bg-white p-6 shadow-md
              "
            >
              <div className="mb-3 text-3xl">📍</div>

              <span className="text-sm font-semibold uppercase tracking-wider text-[#D93F77]">
                Visit Us
              </span>

              <p className="mt-3 leading-7 text-gray-600">
                {siteConfig.address}
              </p>
            </div>
          </div>

          {/* Right Side Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}