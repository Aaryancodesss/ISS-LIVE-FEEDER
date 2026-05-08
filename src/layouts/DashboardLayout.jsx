import { Outlet } from "react-router-dom";
import AnimatedBackground from "../components/ui/AnimatedBackground";
import CursorGlow from "../components/ui/CursorGlow";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import MobileNav from "../components/layout/MobileNav";
import Footer from "../components/layout/Footer";

function DashboardLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-mesh text-slate-100">
      <AnimatedBackground />
      <CursorGlow />
      <div className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_top,rgba(114,246,255,0.12),transparent_35%),linear-gradient(180deg,transparent,rgba(4,7,17,0.24))]" />
      <Sidebar />
      <Navbar />
      <main className="relative z-20 mx-auto flex min-h-screen w-full max-w-[1700px] px-4 pb-28 pt-24 sm:px-6 lg:px-8 lg:pl-28 xl:pl-80">
        <div className="w-full">
          <Outlet />
          <Footer />
        </div>
      </main>
      <MobileNav />
    </div>
  );
}

export default DashboardLayout;
