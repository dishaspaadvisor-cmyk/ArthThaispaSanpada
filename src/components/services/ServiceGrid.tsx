import SectionTitle from "@/components/common/SectionTitle";
import ServiceCard from "@/components/services/ServiceCard";
import { services } from "@/data/services";

export default function ServiceGrid() {
  return (
    <section className="py-20">
      <div className="section-shell">
        
        {/* Center Title & Description */}
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle
            title="Our Services"
            description="Massage services in Sanpada Navi Mumbai | Best Spa In Sanpada Navi Mumbai | Top Spas in Sanpada Navi Mumbai."
          />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
}