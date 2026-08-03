import { useEffect, useState } from "react";
import Container from "@/componets/ui/Container/Container";
import { Link } from "react-router-dom";
import {
  dashboardService,
  type DashboardCategory,
} from "../services/dashboardService";

export default function CategoryShowcase() {
  const [categories, setCategories] = useState<DashboardCategory[]>([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const { data } = await dashboardService.getOverview();
        setCategories(data.categories ?? []);
      } catch (error) {
        console.error("Failed to load dashboard categories", error);
      }
    };

    void loadCategories();
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <Container className="max-w-[1750px]">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-b border-outline-variant/60 pb-6">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-secondary/70 block mb-2">
              CURATED COLLECTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-medium text-primary tracking-tight">
              Explore By Department.
            </h2>
          </div>
          <p className="text-sm font-light text-secondary/80 max-w-md">
            Discover tailored luxury outerwear, organic knitwear, and timeless
            silhouettes crafted for every member of the family.
          </p>
        </div>

        {/* Categories Grid (3 Columns: Women, Men, Kids) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={cat.href}
              className="group relative flex flex-col justify-end overflow-hidden rounded-2xl aspect-[3/4] bg-surface-variant shadow-md hover:shadow-xl transition-all duration-500"
            >
              {/* Category Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-300" />

              {/* Top Tag Badge */}
              <div className="absolute top-6 left-6">
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] bg-white/90 backdrop-blur-md text-primary font-semibold px-3 py-1.5 rounded-md shadow-sm">
                  {cat.tag}
                </span>
              </div>

              {/* Card Content Overlay */}
              <div className="relative p-8 text-white z-10 space-y-2">
                <span className="text-[11px] font-mono tracking-[0.2em] text-white/70 block">
                  {cat.itemCount}
                </span>
                <h3 className="text-3xl sm:text-4xl font-heading font-medium tracking-wide text-white group-hover:translate-x-1 transition-transform duration-300">
                  {cat.name}
                </h3>
                <p className="text-xs font-light text-white/85 leading-relaxed pt-1">
                  {cat.subtitle}
                </p>

                <div className="pt-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-white group-hover:text-white/90">
                  <span>DISCOVER COLLECTION</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
