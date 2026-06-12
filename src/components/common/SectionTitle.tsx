type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionTitleProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl"
      }
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#EF4D88]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-4xl font-bold text-[#D93F77]">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-4xl text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}