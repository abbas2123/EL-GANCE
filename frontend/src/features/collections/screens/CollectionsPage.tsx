import { Link } from "react-router-dom";
import Container from "@/componets/ui/Container/Container";

const collections = [
  {
    title: "Signature Edit",
    description: "Tailoring with sculptural calm and polished essentials.",
    accent: "Women",
  },
  {
    title: "Modern Atelier",
    description:
      "Purpose-built layers and elevated accessories for everyday dressing.",
    accent: "Men",
  },
  {
    title: "Future Heritage",
    description:
      "Soft structure and playful refinement for the next generation.",
    accent: "Kids",
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-outline-variant/70 bg-surface-variant/40">
        <Container className="max-w-[1400px] py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
              COLLECTIONS
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-heading font-medium tracking-tight text-primary">
              Curated stories for every moment.
            </h1>
            <p className="mt-5 text-base leading-8 text-secondary/80">
              Discover separate collections that share the same voice: refined,
              emotional, and quietly luxurious.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-[1400px]">
          <div className="grid gap-8 md:grid-cols-3">
            {collections.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-outline-variant/70 bg-white p-6 shadow-sm"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
                  {item.accent}
                </p>
                <h2 className="mt-4 text-2xl font-heading font-medium text-primary">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-secondary/80">
                  {item.description}
                </p>
                <Link
                  to="/shop"
                  className="mt-6 inline-flex text-sm font-semibold uppercase tracking-[0.2em] text-primary"
                >
                  Explore collection
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
