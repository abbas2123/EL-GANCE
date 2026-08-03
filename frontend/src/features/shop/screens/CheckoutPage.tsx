import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Container from "@/componets/ui/Container/Container";
import {
  dashboardService,
  type DashboardProduct,
} from "@/features/dashboard/services/dashboardService";

export default function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<DashboardProduct | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const { data } = await dashboardService.getOverview();
        const selected =
          data.products?.find((item: DashboardProduct) => item.id === id) ??
          null;
        setProduct(selected);
      } catch (error) {
        console.error("Failed to load checkout product", error);
      } finally {
        setLoading(false);
      }
    };

    void loadProduct();
  }, [id]);

  const summary = useMemo(() => {
    if (!product) return null;
    return {
      title: product.name,
      price: product.price,
      material: product.material,
      category: product.category,
    };
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background px-6 py-20 text-sm text-secondary/70">
        Preparing your order...
      </div>
    );
  }

  if (!product || !summary) {
    return (
      <div className="min-h-screen bg-background px-6 py-20">
        <Container className="max-w-[1000px]">
          <p className="text-sm text-secondary/70">
            We could not find this item for checkout.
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
      <Container className="max-w-[1200px] py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="overflow-hidden rounded-[2rem] border border-outline-variant/70 bg-white shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>

          <div className="rounded-[2rem] border border-outline-variant/70 bg-white p-8 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.25em] font-mono text-secondary/70">
              Secure checkout
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-heading font-medium tracking-tight text-primary">
              Complete your order
            </h1>
            <p className="mt-4 text-sm leading-7 text-secondary/80">
              Your selected piece is ready to be reserved for you. Review the
              details below and confirm when you’re ready.
            </p>

            <div className="mt-8 rounded-[1.5rem] border border-outline-variant/70 bg-surface-variant/40 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-heading font-medium text-primary">
                    {summary.title}
                  </h2>
                  <p className="mt-2 text-sm text-secondary/70">
                    {summary.category} • {summary.material}
                  </p>
                </div>
                <span className="text-lg font-semibold text-primary">
                  {summary.price}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  navigate(`/product/${id}`, { replace: false });
                }}
                className="rounded-full border border-outline-variant/70 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary"
              >
                Back to details
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate("/dashboard", { replace: true });
                }}
                className="rounded-full bg-black px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white"
              >
                Confirm purchase
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
