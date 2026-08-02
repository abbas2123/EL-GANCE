import DashboardHeader from "../components/DashboardHeader";
import CategoryShowcase from "../components/CategoryShowcase";
import CuratedProducts from "../components/CuratedProducts";
import RecentOrders from "../components/RecentOrders";

export default function DashboardPage() {
  return (
    <div className="bg-background min-h-screen">
      <DashboardHeader />
      <CategoryShowcase />
      <CuratedProducts />
      <RecentOrders />
    </div>
  );
}
