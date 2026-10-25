import Image from "next/image";

const sponsors = [
  { name: "The University of Law", logo: "/images/sponsors/university-of-law.png" },
  { name: "BPP University Law School", logo: "/images/sponsors/bpp.png" },
];

export function SponsorsSection() {
  return (
    <section className="bg-cream-50 py-16 md:py-20 border-t border-ink-100" aria-labelledby="sponsors-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-label text-gold-500 mb-3">Supporting our society</p>
        <h2 id="sponsors-heading" className="font-serif text-3xl md:text-4xl text-navy-900 mb-10">Our Sponsors</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {sponsors.map((sponsor) => (
            <div key={sponsor.name} className="border border-ink-100 p-8 md:p-10">
              <div className="relative h-40 rounded bg-white p-6">
                <div className="absolute inset-6">
                  <Image src={sponsor.logo} alt={sponsor.name} fill className="object-contain" sizes="(min-width: 640px) 40vw, 80vw" />
                </div>
              </div>
              <p className="text-navy-900 font-serif text-xl mt-6">{sponsor.name}</p>
              <p className="section-label text-ink-500 mt-2">Society sponsor</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
