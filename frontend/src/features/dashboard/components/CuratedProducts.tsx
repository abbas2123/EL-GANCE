import { useEffect, useMemo, useState } from "react";
import Container from "@/componets/ui/Container/Container";
import {
  dashboardService,
  type DashboardProduct,
} from "../services/dashboardService";

export default function CuratedProducts() {
  const [activeTab, setActiveTab] = useState<"all" | "women" | "men" | "kids">(
    "all",
  );
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [products, setProducts] = useState<DashboardProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const { data } = await dashboardService.getOverview();
        setProducts(data.products ?? []);
      } catch (error) {
        console.error("Failed to load dashboard products", error);
      } finally {
        setLoading(false);
      }
    };

    void loadProducts();
  }, []);

  useEffect(() => {
    const runSearch = async () => {
      if (!debouncedQuery.trim()) {
        const { data } = await dashboardService.getOverview();
        setProducts(data.products ?? []);
        return;
      }

      try {
        const { data } = await dashboardService.search(debouncedQuery);
        setProducts(data.items ?? []);
      } catch (error) {
        console.error("Search failed", error);
      }
    };

    void runSearch();
  }, [debouncedQuery]);

  const filteredProducts = useMemo(() => {
    if (activeTab === "all") {
      return products;
    }

    return products.filter((product) => product.category === activeTab);
  }, [activeTab, products]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section className="py-16 lg:py-24 bg-surface-variant/30 border-t border-outline-variant">
      <Container className="max-w-[1750px]">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-outline-variant/60 pb-6">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-secondary/70 block mb-2">
              SEASONAL SELECTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-medium text-primary tracking-tight">
              Curated Products.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name, material or category"
              className="w-full sm:w-72 rounded-full border border-outline-variant/80 bg-white px-4 py-2.5 text-sm text-primary outline-none focus:border-primary"
            />
            <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-2 md:pb-0">
              {(["all", "women", "men", "kids"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs uppercase tracking-[0.2em] font-semibold px-5 py-2.5 rounded-full transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? "bg-black text-white shadow-md"
                      : "bg-white border border-outline-variant/80 text-secondary hover:text-primary hover:border-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-sm text-secondary/70">
            Loading curated pieces...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-outline-variant/70 bg-white/70 px-6 py-10 text-center text-sm text-secondary/80">
            No pieces match your search yet. Try a broader term.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product: DashboardProduct) => (
              <div
                key={product.id}
                className="bg-white border border-outline-variant/70 rounded-xl overflow-hidden group shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Product Image Container */}
                <div className="relative aspect-[4/5] bg-surface-variant overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Tag Badge */}
                  {product.tag && (
                    <span className="absolute top-4 left-4 text-[9px] uppercase font-mono tracking-[0.2em] bg-black text-white px-3 py-1 rounded-sm shadow-sm">
                      {product.tag}
                    </span>
                  )}

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Add to Wishlist"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-secondary hover:text-red-500 transition-colors shadow-sm"
                  >
                    <svg
                      className={`w-4 h-4 ${
                        wishlist.includes(product.id)
                          ? "fill-red-500 text-red-500"
                          : "fill-none"
                      }`}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Product Info Content */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] font-mono text-secondary/70 mb-1">
                      <span>{product.category}</span>
                      <span>{product.material}</span>
                    </div>
                    <h3 className="text-lg font-heading font-medium text-primary group-hover:text-black transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-outline-variant/60 flex items-center justify-between">
                    <span className="text-lg font-heading font-semibold text-primary">
                      {product.price}
                    </span>

                    <button className="bg-black text-white text-[10px] uppercase tracking-[0.2em] font-semibold px-4 py-2.5 rounded hover:bg-black/90 active:scale-95 transition-all shadow-sm">
                      ADD TO BAG
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
