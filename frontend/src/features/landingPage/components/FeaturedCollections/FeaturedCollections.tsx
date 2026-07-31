import Container from "@/componets/ui/Container/Container";
import { featuredCollections } from "./collectionData";
import { Link } from "react-router-dom";

export default function FeaturedCollections() {
  const mainCollection = featuredCollections.find((c) => c.isMain) || featuredCollections[0];
  const sideCollections = featuredCollections.filter((c) => !c.isMain);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <Container className="max-w-[1750px]">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10 lg:mb-14 pb-4 border-b border-outline-variant/60">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-heading font-medium tracking-tight text-primary">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="group flex items-center gap-2 text-sm lg:text-base font-medium tracking-wide text-primary hover:opacity-75 transition-opacity"
          >
            <span>See All Products</span>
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

        {/* Collections Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Featured Collection (Left) */}
          <div className="lg:col-span-7 group cursor-pointer">
            <Link to={mainCollection.href} className="block">
              <div className="relative w-full aspect-[4/3] lg:aspect-[16/11] overflow-hidden rounded-2xl bg-surface-variant shadow-sm">
                <img
                  src={mainCollection.image}
                  alt={mainCollection.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
              </div>
              <div className="mt-5">
                <h3 className="text-2xl lg:text-3xl font-heading font-medium text-primary group-hover:opacity-80 transition-opacity">
                  {mainCollection.title}
                </h3>
                <p className="text-sm lg:text-base text-secondary/80 mt-1.5 font-normal tracking-wide">
                  {mainCollection.subtitle}
                </p>
              </div>
            </Link>
          </div>

          {/* Side Collections (Right Column) */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:gap-10">
            {sideCollections.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <Link to={item.href} className="flex flex-col sm:flex-row lg:flex-col gap-4 sm:gap-6 lg:gap-4 items-start">
                  <div className="relative w-full sm:w-1/2 lg:w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden rounded-xl bg-surface-variant shadow-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />
                  </div>
                  <div className="sm:w-1/2 lg:w-full sm:pt-2 lg:pt-0">
                    <h3 className="text-xl lg:text-2xl font-heading font-medium text-primary group-hover:opacity-80 transition-opacity">
                      {item.title}
                    </h3>
                    <p className="text-sm lg:text-base text-secondary/80 mt-1 font-normal tracking-wide">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
