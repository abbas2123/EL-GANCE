import Container from "@/componets/ui/Container/Container";
import aboutHeroImg from "@/assets/About/hero.png";

export default function AboutHero() {
  return (
    <section className="pt-12 pb-20 lg:pt-16 lg:pb-28 bg-background">
      <Container className="max-w-[1750px]">
        {/* Header Title */}
        <div className="max-w-4xl mx-auto text-center mb-12 lg:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-4 block">
            ABOUT ELÉGANCE
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-medium tracking-tight text-primary leading-[1.1]">
            Redefining Luxury Through <br className="hidden sm:inline" />
            Purpose & Precision.
          </h1>
          <p className="mt-6 text-base sm:text-lg lg:text-xl font-light text-secondary/80 leading-relaxed max-w-2xl mx-auto">
            Founded on the principle of conscious minimalism, ELÉGANCE creates wardrobe staples designed to endure beyond seasonal trends.
          </p>
        </div>

        {/* Hero Image Banner */}
        <div className="relative w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden rounded-2xl lg:rounded-3xl bg-surface-variant shadow-lg">
          <img
            src={aboutHeroImg}
            alt="ELÉGANCE Luxury Architecture"
            className="w-full h-full object-cover object-center filter contrast-[1.02]"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </Container>
    </section>
  );
}
