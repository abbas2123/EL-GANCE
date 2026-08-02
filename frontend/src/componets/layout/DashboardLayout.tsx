import { Outlet } from "react-router-dom";
import DashboardNavbar from "@/componets/layout/DashboardNavbar";
import LandingFooter from "@/componets/layout/LandingFooter";

export default function DashboardLayout() {
  return (
    <>
      <DashboardNavbar />

      <main>
        <Outlet />
      </main>

      <LandingFooter />
    </>
  );
}
