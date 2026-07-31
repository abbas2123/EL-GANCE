import { Outlet } from "react-router-dom";
import LandingNavbar from "@/componets/layout/LandingNavbar";
import Footer from "@/componets/layout/LandingFooter";

export default function MainLayout() {
  return (
    <>
      <LandingNavbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
