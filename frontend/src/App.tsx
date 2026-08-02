import { Route, Routes } from "react-router-dom";

// Layouts
import MainLayout from "./componets/layout/layouts";
import DashboardLayout from "./componets/layout/DashboardLayout";

// Public pages (Landing)
import LandingPage from "./features/landingPage/screens/LandingPage";
import AboutPage from "./features/about/screens/AboutPage";
import JourneyPage from "./features/journey/screens/JourneyPage";

// Auth pages
import Login from "./features/Auth/screen/login";
import Signup from "./features/Auth/screen/signup";

// Protected / After-login pages
import DashboardPage from "./features/dashboard/screens/DashboardPage";

function App() {
  return (
    <Routes>
      {/* ─── PUBLIC ROUTES — LandingNavbar + Footer ─────────────────────── */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* ─── PRIVATE ROUTES — DashboardNavbar + member layout ───────────── */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
}

export default App;
