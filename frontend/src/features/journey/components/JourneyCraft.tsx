import Container from "@/componets/ui/Container/Container";
import { Link } from "react-router-dom";

export default function JourneyCraft() {
  return (
    <section className="py-24 lg:py-36 bg-surface-variant/30 border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-4 block">
            OUR COMMITMENT
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-primary mb-6">
            The Journey Has Just Begun.
          </h2>

          <p className="text-base sm:text-lg lg:text-xl font-light text-secondary/80 leading-relaxed mb-12 max-w-2xl mx-auto">
            Explore our latest collection designed with the same relentless commitment to craftsmanship, form, and longevity.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/collections"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-background text-xs uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity"
            >
              DISCOVER COLLECTIONS
            </Link>
            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-4 border border-primary text-primary text-xs uppercase tracking-[0.2em] font-semibold hover:bg-primary hover:text-background transition-colors"
            >
              LEARN ABOUT US
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
