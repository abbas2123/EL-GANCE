import Container from "@/componets/ui/Container/Container";
import { Link } from "react-router-dom";

export default function AboutManifesto() {
  return (
    <section className="py-24 lg:py-36 bg-surface-variant/30 border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-6 block">
            THE MANIFESTO
          </span>

          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-heading font-normal tracking-tight text-primary leading-snug italic mb-10">
            &ldquo;True elegance is not about being noticed, it is about being remembered. We build objects of permanence for those who appreciate quiet mastery.&rdquo;
          </blockquote>

          <p className="text-xs uppercase tracking-[0.2em] font-medium text-secondary/70 mb-12">
            — THE ELÉGANCE DESIGN ATELIER, MELBOURNE & PARIS
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/collections"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-background text-xs uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-opacity"
            >
              EXPLORE COLLECTIONS
            </Link>
            <Link
              to="/journey"
              className="w-full sm:w-auto px-8 py-4 border border-primary text-primary text-xs uppercase tracking-[0.2em] font-semibold hover:bg-primary hover:text-background transition-colors"
            >
              READ OUR JOURNEY
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
