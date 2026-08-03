import { Route, Routes } from "react-router-dom";

// Layouts
import MainLayout from "./componets/layout/layouts";
import DashboardLayout from "./componets/layout/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
// Public pages (Landing)
import LandingPage from "./features/landingPage/screens/LandingPage";
import AboutPage from "./features/about/screens/AboutPage";
import JourneyPage from "./features/journey/screens/JourneyPage";

// Auth pages
import Login from "./features/Auth/screen/login";
import Signup from "./features/Auth/screen/signup";

// Protected / After-login pages
import DashboardPage from "./features/dashboard/screens/DashboardPage";
import ShopPage from "./features/shop/screens/ShopPage";
import ProductDetailPage from "./features/shop/screens/ProductDetailPage";
import CheckoutPage from "./features/shop/screens/CheckoutPage";
import CollectionsPage from "./features/collections/screens/CollectionsPage";

function App() {
  return (
    <Routes>
      {/* ─── PUBLIC + MEMBER SHOP ROUTES ─────────────────────────────── */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/checkout/:id" element={<CheckoutPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* ─── PRIVATE ROUTES — DashboardNavbar + member layout ───────────── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
