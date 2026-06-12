import Image from "next/image";

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
}

export default function PageBanner({
  eyebrow,
  title,
  description,
  image,
}: PageBannerProps) {
  return (
    <section className="relative h-[65vh] min-h-[500px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={image}
        alt={title}
        fill
        sizes="100vw"
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/40" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="mx-auto max-w-4xl text-center text-white">
          {eyebrow && (
            <span className="mb-5 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-sm">
              {eyebrow}
            </span>
          )}

          <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>

          {description && (
            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/90 sm:text-lg md:text-xl">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}