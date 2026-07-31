import Container from "@/componets/ui/Container/Container";
import craftsmanImg from "@/assets/BrandStory/craftsman.png";
import { Link } from "react-router-dom";

export default function BrandStory() {
  return (
    <section className="py-20 lg:py-32 bg-background border-t border-outline-variant/40">
      <Container className="max-w-[1750px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Image */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-surface-variant shadow-md">
              <img
                src={craftsmanImg}
                alt="Artisan craftsmanship"
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.05] hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-center max-w-2xl lg:max-w-none">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-secondary mb-4 block">
              OUR PHILOSOPHY
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium tracking-tight text-primary leading-[1.15] mb-8">
              Intentional design for <br className="hidden sm:inline" />
              the modern minimalist.
            </h2>

            <div className="space-y-6 text-base lg:text-lg font-light text-secondary/90 leading-relaxed">
              <p>
                At ELÉGANCE, we believe true luxury lies in simplicity. Our approach is rooted in the &apos;less but better&apos; ethos—stripping away the unnecessary to reveal the essential beauty of form and material.
              </p>
              <p>
                Every piece is crafted with a focus on sustainability, ethical craftsmanship, and longevity. Designed in Melbourne, we create timeless styles that age with grace and tell a story of conscious living.
              </p>
            </div>

            <div className="mt-10">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-base font-medium tracking-wide text-primary border-b border-primary/60 pb-1 hover:border-primary transition-colors group"
              >
                <span>Read Our Story</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
