import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/componets/ui/Container/Container";
import {
  dashboardService,
  type DashboardProduct,
} from "@/features/dashboard/services/dashboardService";

const tabs = ["all", "women", "men", "kids"] as const;
type CategoryTab = (typeof tabs)[number];
type SortOption = "featured" | "price-asc" | "price-desc";

export default function ShopPage() {
  const [products, setProducts] = useState<DashboardProduct[]>([]);
  const [activeTab, setActiveTab] = useState<CategoryTab>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const { data } = await dashboardService.getOverview();
        setProducts(data.products ?? []);
      } catch (error) {
        console.error("Failed to load shop products", error);
      } finally {
        setLoading(false);
      }
    };

    void loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeTab !== "all") {
      result = result.filter((product) => product.category === activeTab);
    }

    if (sortBy === "price-asc") {
      result.sort(
        (a, b) =>
          Number.parseFloat(b.price.replace(/[^\d.]/g, "")) -
          Number.parseFloat(a.price.replace(/[^\d.]/g, "")),
      );
    }

    if (sortBy === "price-desc") {
      result.sort(
        (a, b) =>
          Number.parseFloat(a.price.replace(/[^\d.]/g, "")) -
          Number.parseFloat(b.price.replace(/[^\d.]/g, "")),
      );
    }

    return result;
  }, [activeTab, products, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-outline-variant/70 bg-surface-variant/40">
        <Container className="max-w-[1750px] py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-2xl">
              <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
                THE SHOP
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-heading font-medium tracking-tight text-primary">
                Quiet luxury, made visible.
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-8 text-secondary/80 max-w-xl">
                Discover refined essentials for the modern wardrobe, from
                sculptural tailoring to heirloom-ready knitwear.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/dashboard"
                  className="rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black/90"
                >
                  View Curated Picks
                </Link>
                <Link
                  to="/about"
                  className="rounded-full border border-outline-variant/80 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary transition hover:border-primary"
                >
                  Our Story
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-outline-variant/70 bg-white shadow-lg">
              <img
                src={
                  products[0]?.image ??
                  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"
                }
                alt="Editorial fashion selection"
                className="h-full min-h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-primary shadow-sm">
                Seasonal edit 2026
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-[1750px]">
          <div className="flex flex-col gap-6 border-b border-outline-variant/60 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
                PRODUCT LISTING
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-medium tracking-tight text-primary">
                Crafted for the season.
              </h2>
            </div>

            <label className="flex items-center gap-2 rounded-full border border-outline-variant/70 bg-white px-4 py-2 text-sm text-secondary">
              <span className="text-[10px] uppercase tracking-[0.2em]">
                Sort
              </span>
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                className="bg-transparent text-sm font-medium text-primary outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="rounded-[1.5rem] border border-outline-variant/70 bg-white p-6 shadow-sm">
              <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
                Categories
              </p>
              <div className="mt-4 space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-left text-sm font-medium transition ${
                      activeTab === tab
                        ? "bg-black text-white shadow-sm"
                        : "bg-surface-variant/50 text-secondary hover:bg-surface-variant hover:text-primary"
                    }`}
                  >
                    <span>
                      {tab === "all"
                        ? "All Pieces"
                        : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">
                      {tab === "all" ? "01" : "02"}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-8 rounded-[1.25rem] border border-outline-variant/70 bg-surface-variant/40 p-4">
                <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
                  Curated Notes
                </p>
                <p className="mt-3 text-sm leading-7 text-secondary/80">
                  Browse by silhouette, then refine by price or material to
                  build a wardrobe with intention.
                </p>
              </div>
            </aside>

            <div>
              {loading ? (
                <div className="text-sm text-secondary/70">
                  Loading the collection...
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-outline-variant/70 bg-white/70 px-6 py-10 text-center text-sm text-secondary/80">
                  No pieces match this selection yet.
                </div>
              ) : (
                <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <article
                      key={product.id}
                      className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-surface-variant">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                        {product.tag && (
                          <span className="absolute left-4 top-4 rounded-full bg-black/85 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-white">
                            {product.tag}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-secondary/70">
                            <span>{product.category}</span>
                            <span>{product.material}</span>
                          </div>
                          <h3 className="mt-3 text-xl font-heading font-medium text-primary">
                            {product.name}
                          </h3>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-outline-variant/60 pt-4">
                          <span className="text-lg font-semibold text-primary">
                            {product.price}
                          </span>
                          <Link
                            to={`/product/${product.id}`}
                            className="rounded-full bg-black px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black/90"
                          >
                            View details
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
