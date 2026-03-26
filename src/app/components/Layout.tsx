import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { CourseProvider } from "./CourseContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-0">
        <CourseProvider>
          <Outlet />
        </CourseProvider>
      </main>
      <Footer />
    </div>
  );
}