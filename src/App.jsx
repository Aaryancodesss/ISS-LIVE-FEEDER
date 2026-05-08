import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import HomePage from "./pages/HomePage";
import IntroOverlay from "./components/ui/IntroOverlay";
import useDashboardStore from "./store/useDashboardStore";

function App() {
  const location = useLocation();
  const initializeTheme = useDashboardStore((state) => state.initializeTheme);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  return (
    <>
      <IntroOverlay />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<DashboardLayout />}>
            <Route index element={<HomePage />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
