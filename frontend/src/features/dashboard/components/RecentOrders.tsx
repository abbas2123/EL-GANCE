import Container from "@/componets/ui/Container/Container";
import { recentOrders, type Order } from "../data/dashboardData";

export default function RecentOrders() {
  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "In Transit":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "Delivered":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      default:
        return "bg-slate-50 text-slate-800 border-slate-200";
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-background border-t border-outline-variant">
      <Container className="max-w-[1750px]">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-outline-variant/60">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-secondary/70 block mb-2">
              ACTIVITY HISTORY
            </span>
            <h2 className="text-3xl font-heading font-medium text-primary tracking-tight">
              Recent Orders & Deliveries.
            </h2>
          </div>

          <button className="text-xs uppercase tracking-[0.18em] font-semibold text-primary underline hover:opacity-80 transition-opacity">
            VIEW ALL ORDERS →
          </button>
        </div>

        {/* Orders Table Container */}
        <div className="bg-white border border-outline-variant/70 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-variant/40 text-[10px] uppercase font-mono tracking-[0.2em] text-secondary/80 border-b border-outline-variant/60">
                <tr>
                  <th className="py-4 px-6">ORDER ID</th>
                  <th className="py-4 px-6">DATE</th>
                  <th className="py-4 px-6">ITEMS</th>
                  <th className="py-4 px-6">TOTAL</th>
                  <th className="py-4 px-6">STATUS</th>
                  <th className="py-4 px-6 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60 text-primary">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-surface-variant/20 transition-colors">
                    <td className="py-5 px-6 font-mono font-medium text-xs">
                      {order.id}
                    </td>
                    <td className="py-5 px-6 text-xs text-secondary/80 font-light">
                      {order.date}
                    </td>
                    <td className="py-5 px-6 text-xs font-normal max-w-xs truncate">
                      {order.items}
                    </td>
                    <td className="py-5 px-6 font-heading font-semibold text-sm">
                      {order.total}
                    </td>
                    <td className="py-5 px-6">
                      <span
                        className={`inline-block text-[10px] uppercase font-mono tracking-[0.15em] font-semibold px-3 py-1 rounded-full border ${getStatusBadge(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <button className="text-xs uppercase tracking-[0.15em] font-semibold text-primary hover:underline">
                        TRACK ORDER
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
