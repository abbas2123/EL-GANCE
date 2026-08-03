import { useEffect, useState } from "react";
import Container from "@/componets/ui/Container/Container";
import { useAuth } from "@/hooks/useAuth";
import { dashboardService } from "../services/dashboardService";

export default function DashboardHeader() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] ?? "Member";
  const [stats, setStats] = useState([
    { label: "ACTIVE ORDERS", value: "01", subtext: "1 in transit" },
    { label: "SAVED ITEMS", value: "08", subtext: "Wishlist updated" },
    {
      label: "PRIVATE CIRCLE TIER",
      value: "VIP",
      subtext: "Early Access Active",
    },
    {
      label: "ATELIER CREDITS",
      value: "$450",
      subtext: "Redeemable on checkout",
    },
  ]);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const { data } = await dashboardService.getOverview();
        const productCount = data.products?.length ?? 0;
        setStats([
          {
            label: "CURATED PIECES",
            value: String(productCount),
            subtext: "Live from the atelier",
          },
          { label: "SAVED ITEMS", value: "08", subtext: "Wishlist updated" },
          {
            label: "PRIVATE CIRCLE TIER",
            value: "VIP",
            subtext: "Early Access Active",
          },
          {
            label: "ATELIER CREDITS",
            value: "$450",
            subtext: "Redeemable on checkout",
          },
        ]);
      } catch (error) {
        console.error("Failed to load dashboard summary", error);
      }
    };

    void loadSummary();
  }, []);

  return (
    <section className="bg-surface-variant/30 border-b border-outline-variant py-10 lg:py-14">
      <Container className="max-w-[1750px]">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 ">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] bg-black text-white px-3 py-1 rounded-full font-medium">
                MEMBER DASHBOARD
              </span>
              <span className="text-xs text-secondary/70 font-light">
                • Welcome back
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium text-primary tracking-tight">
              Welcome, {firstName}.
            </h1>
            <p className="text-sm font-light text-secondary/80 mt-2 max-w-xl leading-relaxed">
              Explore your personal atelier, curated seasonal drops for Women,
              Men & Kids, and manage your private orders.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-outline-variant/70 bg-white/80 p-5 shadow-sm"
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-secondary/70">
                {stat.label}
              </p>
              <p className="mt-3 text-2xl font-heading font-semibold text-primary">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-secondary/70">{stat.subtext}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
