import Container from "@/componets/ui/Container/Container";

export default function AboutStory() {
  const stats = [
    { label: "Material Traceability", value: "100%" },
    { label: "Artisan Workshops", value: "12+" },
    { label: "Carbon Neutral Shipping", value: "Global" },
    { label: "Garment Lifetime Warranty", value: "Endless" },
  ];

  return (
    <section className="py-20 lg:py-32 bg-background border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Heading & Mission */}
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-4 block">
              OUR ORIGIN
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-primary leading-[1.15]">
              Born out of a desire for quiet elegance.
            </h2>
          </div>

          {/* Right Column: Paragraphs */}
          <div className="lg:col-span-7 space-y-6 text-base lg:text-lg font-light text-secondary/90 leading-relaxed">
            <p>
              Established in 2021, ELÉGANCE was conceived as a counter-narrative to fast fashion. We believe that garments should be treated as investment pieces—objects of sculpture and utility meant to be lived in, cared for, and cherished over decades.
            </p>
            <p>
              Each silhouette is meticulously developed through months of draping, prototyping, and wear testing. We collaborate exclusively with heritage mills across Italy, Japan, and France to source natural fibers of unprecedented quality.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-outline-variant/50">
          {stats.map((stat, index) => (
            <div key={index} className="text-center md:text-left">
              <span className="block text-4xl lg:text-5xl font-heading font-medium text-primary mb-2">
                {stat.value}
              </span>
              <span className="text-xs lg:text-sm uppercase tracking-[0.15em] font-medium text-secondary/80">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
