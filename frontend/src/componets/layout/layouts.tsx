import { Outlet } from "react-router-dom";
import LandingNavbar from "@/componets/layout/LandingNavbar";
import DashboardNavbar from "@/componets/layout/DashboardNavbar";
import Footer from "@/componets/layout/LandingFooter";
import { useAuth } from "@/hooks/useAuth";

export default function MainLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {isAuthenticated ? <DashboardNavbar /> : <LandingNavbar />}

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
