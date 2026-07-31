import { Route, Routes } from "react-router-dom";
import LandingPage from "./features/landingPage/screens/LandingPage";
import AboutPage from "./features/about/screens/AboutPage";
import JourneyPage from "./features/journey/screens/JourneyPage";
import MainLayout from "./componets/layout/layouts";
import Login from "./features/Auth/screen/login";
import Signup from "./features/Auth/screen/signup";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
    </Routes>
  );
}

export default App;
