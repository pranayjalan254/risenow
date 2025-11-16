"use client";

import { useState, useEffect } from "react";
import DashboardView from "@/components/views/dashboard";
import InvestmentsView from "@/components/views/investments";
import GoalsView from "@/components/views/goals";
import ProfileView from "@/components/views/profile";
import WatchlistView from "@/components/views/watchlist";
import FundDetailView from "@/components/views/fund-detail";
import FixedDepositsView from "@/components/views/fixed-deposits";
import TaxSavingView from "@/components/views/tax-saving";
import ExpenseTrackerView from "@/components/views/expense-tracker";
import SIPCalculatorView from "@/components/views/sip-calculator";
import PortfolioHealthView from "@/components/views/portfolio-health";
import ETGeniusView from "@/components/views/et-genius";
import BottomNavigation from "@/components/bottom-navigation";

type ViewType =
  | "dashboard"
  | "investments"
  | "goals"
  | "profile"
  | "watchlist"
  | "fund-detail"
  | "fixed-deposits"
  | "tax-saving"
  | "expense-tracker"
  | "sip-calculator"
  | "portfolio-health"
  | "et-genius";

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewType>("dashboard");
  const [selectedFund, setSelectedFund] = useState<string | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) =>
          console.log("Service Worker registered:", registration)
        )
        .catch((error) =>
          console.log("Service Worker registration failed:", error)
        );
    }
  }, []);

  const handleFundClick = (fundName: string) => {
    setSelectedFund(fundName);
    setCurrentView("fund-detail");
  };

  const handleBackFromFundDetail = () => {
    setCurrentView("investments");
    setSelectedFund(null);
  };

  const handleWatchlistClick = () => {
    setCurrentView("watchlist");
  };

  const handleBackFromWatchlist = () => {
    setCurrentView("dashboard");
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <main className="flex-1 overflow-y-auto pb-20">
        {currentView === "dashboard" && (
          <DashboardView onWatchlistClick={handleWatchlistClick} />
        )}
        {currentView === "investments" && (
          <InvestmentsView onFundClick={handleFundClick} />
        )}
        {currentView === "goals" && <GoalsView />}
        {currentView === "profile" && <ProfileView />}
        {currentView === "watchlist" && (
          <WatchlistView onBack={handleBackFromWatchlist} />
        )}
        {currentView === "fund-detail" && (
          <FundDetailView
            fundName={selectedFund}
            onBack={handleBackFromFundDetail}
          />
        )}
        {currentView === "fixed-deposits" && (
          <FixedDepositsView onBack={() => setCurrentView("dashboard")} />
        )}
        {currentView === "tax-saving" && (
          <TaxSavingView onBack={() => setCurrentView("dashboard")} />
        )}
        {currentView === "expense-tracker" && (
          <ExpenseTrackerView onBack={() => setCurrentView("dashboard")} />
        )}
        {currentView === "sip-calculator" && (
          <SIPCalculatorView onBack={() => setCurrentView("dashboard")} />
        )}
        {currentView === "portfolio-health" && (
          <PortfolioHealthView onBack={() => setCurrentView("dashboard")} />
        )}
        {currentView === "et-genius" && (
          <ETGeniusView onBack={() => setCurrentView("dashboard")} />
        )}
      </main>

      <BottomNavigation
        currentView={currentView}
        onViewChange={(view) => setCurrentView(view as ViewType)}
        onExtraViewClick={(view) => setCurrentView(view as ViewType)}
      />
    </div>
  );
}
