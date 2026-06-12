import {
  FaSpa,
  FaLeaf,
  FaHeart,
  FaAward,
} from "react-icons/fa";

const reasons = [
  {
    icon: FaSpa,
    title: "Personalized Treatments",
    description:
      "Customized massage therapies designed around your comfort and wellness needs.",
  },
  {
    icon: FaLeaf,
    title: "Relaxing Environment",
    description:
      "Peaceful ambiance with soothing aromas for complete relaxation.",
  },
  {
    icon: FaHeart,
    title: "Transparent Service",
    description:
      "Professional service, clear pricing, and hassle-free booking experience.",
  },
  {
    icon: FaAward,
    title: "Premium Expertise",
    description:
      "Experienced therapists offering authentic Thai wellness treatments.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FFF8FB] to-[#FFF1F6] py-24">
      {/* Background Effects */}
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-pink-100/50 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />

      <div className="section-shell relative z-10">
        {/* Section Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-[#D93F77]">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#D93F77] md:text-5xl">
            Luxury Thai Spa & Wellness in Navi Mumbai
          </h2>

          {/* <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Every detail of Arth Thai Spa is thoughtfully designed to create a
            peaceful escape where relaxation, professionalism, and authentic
            Thai wellness come together.
          </p> */}
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-pink-100
                  bg-white
                  p-8
                  text-center
                  shadow-md
                  transition-all
                  duration-500
                  hover:-translate-y-3
                  hover:shadow-2xl
                "
              >
                {/* Hover Glow */}
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-pink-100 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100" />

                {/* Icon */}
                <div
                  className="
                    mx-auto mb-6
                    flex h-20 w-20
                    items-center justify-center
                    rounded-full
                    bg-[#D93F77]
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                >
                  <Icon size={32} />
                </div>

                {/* Title */}
                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="leading-7 text-gray-600">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}