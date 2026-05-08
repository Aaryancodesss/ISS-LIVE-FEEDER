import { Suspense, lazy } from "react";
import HeroSection from "../sections/HeroSection";
import LoadingOrb from "../components/ui/LoadingOrb";

const TrackingSection = lazy(() => import("../sections/TrackingSection"));
const PeopleSection = lazy(() => import("../sections/PeopleSection"));
const NewsSection = lazy(() => import("../sections/NewsSection"));
const AnalyticsSection = lazy(() => import("../sections/AnalyticsSection"));
const ChatbotDock = lazy(() => import("../sections/ChatbotDock"));

function HomePage() {
  return (
    <div className="space-y-8 lg:space-y-10">
      <HeroSection />
      <Suspense fallback={<LoadingOrb className="py-24" label="Loading telemetry modules" />}>
        <TrackingSection />
        <PeopleSection />
        <NewsSection />
        <AnalyticsSection />
        <ChatbotDock />
      </Suspense>
    </div>
  );
}

export default HomePage;
