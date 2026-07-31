import Container from "@/componets/ui/Container/Container";

export default function JourneyTimeline() {
  const milestones = [
    {
      year: "2021",
      title: "The Genesis",
      subtitle: "Melbourne, Australia",
      description:
        "ELÉGANCE was born in a small light-filled Melbourne loft. Our debut release was a single 6-piece capsule collection cut from deadstock Italian wool, proving that minimalist design could be both sustainable and deeply emotional.",
      tag: "CAPSULE NO. 01",
    },
    {
      year: "2022",
      title: "European Atelier Partnerships",
      subtitle: "Biella, Italy & Lyon, France",
      description:
        "We bypassed traditional fashion distributors to form direct, long-term partnerships with century-old family mills in Northern Italy and France. This gave us complete control over raw fiber sourcing and artisanal quality.",
      tag: "DIRECT CRAFTSMANSHIP",
    },
    {
      year: "2023",
      title: "100% Material Traceability",
      subtitle: "Supply Chain Innovation",
      description:
        "We introduced digital passports for every ELÉGANCE garment. By scanning a subtle woven QR tag, owners can trace their garment’s origin from raw organic farm to final hand-finish.",
      tag: "CIRCULAR LUXURY",
    },
    {
      year: "2024",
      title: "Flagship Sanctuary & Lifetime Guarantee",
      subtitle: "Melbourne Flagship",
      description:
        "Opened our architectural sanctuary store in Melbourne, designed as a peaceful gallery space. Simultaneously launched our Lifetime Repair Guarantee, offering complimentary restoration for life.",
      tag: "PERMANENCE",
    },
    {
      year: "2025+",
      title: "The Next Heritage",
      subtitle: "Global Presence",
      description:
        "Continuing our pursuit of quiet luxury, expanding curated editorial spaces in Tokyo, London, and New York while adhering strictly to zero-waste manufacturing limits.",
      tag: "THE FUTURE",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-background border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="max-w-3xl mb-16 lg:mb-24">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-4 block">
            THE CHRONICLE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-primary">
            Key Milestones Along the Path
          </h2>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-outline-variant/60 ml-4 sm:ml-8 lg:ml-12 pl-8 sm:pl-12 lg:pl-16 space-y-16 lg:space-y-24">
          {milestones.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-[37px] sm:-left-[53px] lg:-left-[69px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:scale-125 transition-transform duration-300" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                {/* Year Marker */}
                <div className="lg:col-span-3">
                  <span className="text-3xl lg:text-4xl font-heading font-medium text-primary block">
                    {item.year}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-secondary/70 mt-1 block">
                    {item.subtitle}
                  </span>
                </div>

                {/* Content Block */}
                <div className="lg:col-span-9 bg-surface-variant/40 p-8 sm:p-10 rounded-2xl border border-outline-variant/30 hover:border-outline-variant/80 transition-colors">
                  <span className="inline-block text-[10px] font-mono uppercase tracking-[0.2em] bg-primary text-background px-3 py-1 rounded-full mb-4">
                    {item.tag}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-heading font-medium text-primary mb-4">
                    {item.title}
                  </h3>
                  <p className="text-base lg:text-lg font-light text-secondary/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
