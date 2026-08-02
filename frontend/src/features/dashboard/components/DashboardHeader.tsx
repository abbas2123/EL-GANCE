import Container from "@/componets/ui/Container/Container";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardHeader() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] ?? "Member";
  const stats = [
    { label: "ACTIVE ORDERS", value: "01", subtext: "1 in transit" },
    { label: "SAVED ITEMS", value: "08", subtext: "Wishlist updated" },
    { label: "PRIVATE CIRCLE TIER", value: "VIP", subtext: "Early Access Active" },
    { label: "ATELIER CREDITS", value: "$450", subtext: "Redeemable on checkout" },
  ];

  return (
    <section className="bg-surface-variant/30 border-b border-outline-variant py-10 lg:py-14">
      <Container className="max-w-[1750px]">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline-variant/60">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] bg-black text-white px-3 py-1 rounded-full font-medium">
                MEMBER DASHBOARD
              </span>
              <span className="text-xs text-secondary/70 font-light">• Welcome back</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-medium text-primary tracking-tight">
              Bonjour, {firstName}.
            </h1>
            <p className="text-sm font-light text-secondary/80 mt-2 max-w-xl leading-relaxed">
              Explore your personal atelier, curated seasonal drops for Women, Men & Kids, and manage your private orders.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="bg-white border border-outline-variant/80 text-primary text-xs uppercase tracking-[0.18em] font-semibold px-5 py-3 rounded-md hover:bg-surface-variant/60 transition-colors shadow-sm">
              MY ACCOUNT
            </button>
            <button className="bg-black text-white text-xs uppercase tracking-[0.18em] font-semibold px-5 py-3 rounded-md hover:bg-black/90 transition-colors shadow-md">
              VIEW WISHLIST (8)
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-outline-variant/70 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-secondary/70 block mb-2">
                {item.label}
              </span>
              <div className="text-2xl sm:text-3xl font-heading font-medium text-primary mb-1">
                {item.value}
              </div>
              <span className="text-xs font-light text-secondary/70">
                {item.subtext}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
