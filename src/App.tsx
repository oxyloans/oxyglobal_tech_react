import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import LandingPage from "./LandingPage/LandingPage";
import SocialMediaLinks from "./LandingPage/SocialMediaLinks";
import { appendUtmToUrl, captureUtmParams } from "./utils/utm";
import { publicRoutes } from "./route-manifest";
const PresentationsSection = lazy(() => import("./Pages/Presentation"));
const OxyGlobal4PPage = lazy(() => import("./Pages/OxyGlobal4PPage"));
const OxyBfsaiPage = lazy(() => import("./Pages/OxyBfsaiPage"));

function UtmTracker() {
  const location = useLocation();

  useEffect(() => {
    captureUtmParams(location.search);
  }, [location.search]);

  useEffect(() => {
    const handleOutboundClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || anchor.hasAttribute("download")) return;

      const updatedHref = appendUtmToUrl(rawHref);
      if (updatedHref !== rawHref) {
        anchor.setAttribute("href", updatedHref);
      }
    };

    document.addEventListener("click", handleOutboundClick, true);
    return () => {
      document.removeEventListener("click", handleOutboundClick, true);
    };
  }, []);

  return null;
}

function App() {
  return (
    <Router>
      <UtmTracker />
      <SocialMediaLinks variant="floating" />
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <Routes>
          <Route
            path={publicRoutes.home}
            element={<LandingPage />}
          />

          <Route
            path={publicRoutes.corporatePresentations}
            element={<PresentationsSection />}
          />

          <Route
            path={publicRoutes.oxy4pEcosystem}
            element={<OxyGlobal4PPage />}
          />

          <Route
            path={publicRoutes.oxyBfsai}
            element={<OxyBfsaiPage />}
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;