import Container from "@/componets/ui/Container/Container";
import valuesImg from "@/assets/About/values.png";

export default function AboutValues() {
  const values = [
    {
      number: "01",
      title: "Purity of Material",
      description: "We source exclusively natural, biodegradable textiles—grade-A cashmere, GOTS-certified organic cotton, and raw Mulberry silk.",
    },
    {
      number: "02",
      title: "Architectural Form",
      description: "Every cut is calculated to balance structural rigor with effortless fluid drape, creating timeless silhouettes for everyday movement.",
    },
    {
      number: "03",
      title: "Uncompromising Ethics",
      description: "We partner with family-owned ateliers in Europe and Asia, guaranteeing fair living wages, safe working conditions, and transparent supply chains.",
    },
    {
      number: "04",
      title: "Circular Commitment",
      description: "Designed for longevity, backed by our lifetime repair service to ensure your ELÉGANCE garments stay in circulation forever.",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-background border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-variant shadow-md">
              <img
                src={valuesImg}
                alt="Tactile Luxury Cashmere"
                className="w-full h-full object-cover object-center filter contrast-[1.03]"
              />
            </div>
          </div>

          {/* Values List Side */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-4 block">
              OUR PILLARS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-primary mb-12">
              The values that define every stitch.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
              {values.map((item) => (
                <div key={item.number} className="border-t border-outline-variant/60 pt-6">
                  <span className="text-xs font-mono text-secondary/60 mb-2 block tracking-widest">
                    {item.number}
                  </span>
                  <h3 className="text-xl font-heading font-medium text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm font-light text-secondary/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
