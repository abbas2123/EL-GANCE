import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Container from "@/componets/ui/Container/Container";
import {
  dashboardService,
  type DashboardProduct,
} from "@/features/dashboard/services/dashboardService";
import { useAuth } from "@/hooks/useAuth";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState<DashboardProduct[]>([]);
  const [product, setProduct] = useState<DashboardProduct | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const { data } = await dashboardService.getOverview();
        const list = data.products ?? [];
        setProducts(list);
        const selected =
          list.find((item: DashboardProduct) => item.id === id) ?? null;
        setProduct(selected);
      } catch (error) {
        console.error("Failed to load product", error);
      } finally {
        setLoading(false);
      }
    };

    void loadProduct();
  }, [id]);

  const handleBuy = () => {
    if (!isAuthenticated) {
      navigate("/login", {
        replace: false,
        state: { from: { pathname: `/product/${id}` } },
      });
      return;
    }

    navigate(`/checkout/${id}`, { replace: false });
  };

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products.filter((item) => item.id !== product.id).slice(0, 2);
  }, [product, products]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background px-6 py-20 text-sm text-secondary/70">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background px-6 py-20">
        <Container className="max-w-[1200px]">
          <p className="text-sm text-secondary/70">
            This product is not available right now.
          </p>
          <Link
            to="/shop"
            className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary"
          >
            Back to shop
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Container className="max-w-[1400px] py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="overflow-hidden rounded-[2rem] border border-outline-variant/70 bg-white shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="h-full min-h-[480px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
              Product Details
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-heading font-medium tracking-tight text-primary">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-8 text-secondary/80">
              A refined piece crafted for modern dressing, combining elevated
              materials with a timeless silhouette.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-surface-variant px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary">
                {product.category}
              </span>
              <span className="rounded-full border border-outline-variant/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-secondary">
                {product.material}
              </span>
              {product.tag && (
                <span className="rounded-full border border-outline-variant/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-secondary">
                  {product.tag}
                </span>
              )}
            </div>

            <div className="mt-8 flex items-end gap-3">
              <span className="text-3xl font-heading font-semibold text-primary">
                {product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-secondary/60 line-through">
                  {product.originalPrice}
                </span>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBuy}
                className="rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-black/90"
              >
                {isAuthenticated ? "Buy now" : "Buy now"}
              </button>
              <Link
                to="/shop"
                className="rounded-full border border-outline-variant/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary transition hover:border-primary"
              >
                Continue shopping
              </Link>
            </div>

            <div className="mt-10 rounded-[1.5rem] border border-outline-variant/70 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-heading font-medium text-primary">
                Why you’ll love it
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-secondary/80">
                <li>• Elevated craftsmanship with timeless proportions.</li>
                <li>• Premium material finish designed for everyday luxury.</li>
                <li>• Easy to style across the season and your wardrobe.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-heading font-medium text-primary">
            You may also like
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="rounded-[1.5rem] border border-outline-variant/70 bg-white p-4 shadow-sm"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[1rem]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-heading font-medium text-primary">
                      {item.name}
                    </h3>
                    <p className="text-sm text-secondary/70">{item.material}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
