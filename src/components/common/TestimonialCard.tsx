import type { Testimonial } from "@/types";

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <article
      className="
        flex
        h-[360px]
        flex-col
        rounded-3xl
        border
        border-[#F5D9E5]
        bg-white
        p-7
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      {/* Rating + Badge */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <span
              key={index}
              className={`text-lg ${
                index < (testimonial.rating ?? 5)
                  ? "text-[#FFC107]"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        <span
          className="
            rounded-full
            bg-[#FFF0F6]
            px-3
            py-1
            text-xs
            font-semibold
            text-[#EF4D88]
          "
        >
          Verified Guest
        </span>
      </div>

      {/* Review Content */}
      <div className="flex-1">
        <p className="line-clamp-5 leading-8 text-[#666]">
          {testimonial.quote}
        </p>
      </div>

      {/* Customer Information */}
      <div className="mt-6 flex items-center gap-4 border-t border-[#F5D9E5] pt-5">
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-[#EF4D88]
            text-lg
            font-bold
            text-white
          "
        >
          {testimonial.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h4 className="font-bold text-[#222]">
            {testimonial.name}
          </h4>

          <p className="text-sm font-medium text-[#EF4D88]">
            {testimonial.treatment}
          </p>
        </div>
      </div>
    </article>
  );
}