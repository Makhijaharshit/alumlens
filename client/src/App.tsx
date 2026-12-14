import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Layout from "@/components/layout";
import ComingSoonPage from "@/pages/coming-soon";
import CompaniesPage from "@/pages/companies";
import GapReportPage from "@/pages/gap-report";
import HomePage from "@/pages/home";
import LeaderboardPage from "@/pages/leaderboard";
import NotFoundPage from "@/pages/not-found";
import SeniorsPage from "@/pages/seniors";

/** Starts each new page at the top. */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/gap-report" element={<GapReportPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/seniors" element={<SeniorsPage />} />
          <Route path="/coming-soon/:feature" element={<ComingSoonPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
