interface SectionHeaderProps {
  label?: string;
  heading: React.ReactNode;
  subheading?: string;
  align?: "left" | "center";
  light?: boolean;          // for use on dark backgrounds
  className?: string;
}

export function SectionHeader({
  label,
  heading,
  subheading,
  align = "left",
  light = false,
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={`${isCenter ? "text-center" : ""} ${className}`}>
      {label && (
        <p className={`section-label mb-4 ${light ? "text-gold-400" : "text-gold-600"}`}>
          {label}
        </p>
      )}
      <h2
        className={`font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] font-light text-balance
          ${light ? "text-white" : "text-navy-900"}`}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed max-w-xl font-light
            ${isCenter ? "mx-auto" : ""}
            ${light ? "text-white/70" : "text-ink-500"}`}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}
