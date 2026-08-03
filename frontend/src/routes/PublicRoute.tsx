import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function PublicRoute() {
  const token = localStorage.getItem("accessToken");
  const location = useLocation();

  if (token) {
    if (location.pathname === "/login" || location.pathname === "/signup") {
      return <Navigate to="/shop" replace />;
    }

    return <Outlet />;
  }

  return <Outlet />;
}
