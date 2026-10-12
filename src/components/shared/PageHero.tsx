interface PageHeroProps {
  label?: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
}

export function PageHero({ label, title, description, children }: PageHeroProps) {
  return (
    <section className="bg-navy-900 pt-32 pb-16 md:pt-44 md:pb-20 relative overflow-hidden" aria-label="Page hero">

      {/* Faint grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(201,165,90,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,165,90,1) 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-9">
            {label && (
              <p className="section-label text-gold-400 mb-6 flex items-center gap-3">
                <span className="w-5 h-px bg-gold-500/50" aria-hidden="true" />
                {label}
              </p>
            )}
            <h1
              className="font-serif font-light text-white leading-[1.0] tracking-tight text-balance"
              style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}
            >
              {title}
            </h1>
            {description && (
              <p className="mt-6 text-white/50 text-base md:text-lg font-light leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-gold-500/40 via-gold-500/15 to-transparent" />
    </section>
  );
}
