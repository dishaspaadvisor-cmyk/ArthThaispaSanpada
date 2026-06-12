import SectionTitle from "@/components/common/SectionTitle";
import { siteConfig } from "@/data/site";

export default function MapSection() {
  return (
    <section className="bg-white py-20">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle
            eyebrow="Location"
            title="Visit Arth Thai Spa"
            description="Find us easily and enjoy a relaxing wellness experience in a peaceful environment."
          />
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg">
          {/* Google Map */}
          <div className="h-[450px] w-full">
            <iframe
              title="Arth Thai Spa Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7542.1163804399375!2d73.001786!3d19.061179!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c1153c5e66b1%3A0x5e9ea133a047798b!2sArth%20Thai%20Spa%20Palm%20Beach%20Rd!5e0!3m2!1sen!2sin!4v1781253651779!5m2!1sen!2sin" 
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />
          </div> 
        </div>
      </div>
    </section>
  );
}