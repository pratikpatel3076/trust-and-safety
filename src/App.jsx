import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardPage from './pages/DashboardPage';
import CheckoutRiskSimulator from './pages/CheckoutRiskSimulator';
import ListingConsolePage from './pages/ListingConsolePage';
import ReviewModerationPage from './pages/ReviewModerationPage';
import AuditTrailPage from './pages/AuditTrailPage';
import GuardrailsPage from './pages/GuardrailsPage';
import { ThemeProvider } from './context/ThemeContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [kpis, setKpis] = useState(null);
  const [recentLogs, setRecentLogs] = useState([]);
  const [isResetting, setIsResetting] = useState(false);

  const fetchGlobalData = async () => {
    try {
      // Fetch live KPIs
      const kpiRes = await fetch('/api/stats');
      if (kpiRes.ok) {
        const kpiData = await kpiRes.json();
        setKpis(kpiData);
      }

      // Fetch recent audit logs
      const logRes = await fetch('/api/audit/logs?limit=10');
      if (logRes.ok) {
        const logData = await logRes.json();
        setRecentLogs(logData.logs || []);
      }
    } catch (err) {
      console.error("Global data fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchGlobalData();
  }, []);

  const handleResetDb = async () => {
    setIsResetting(true);
    try {
      await fetch('/api/seed/reset', { method: 'POST' });
      await fetchGlobalData();
    } catch (err) {
      console.error("Reset failed:", err);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col selection:bg-blue-600 selection:text-white transition-colors duration-200">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResetDb={handleResetDb}
        isResetting={isResetting}
        kpis={kpis}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <DashboardPage
            kpis={kpis}
            recentLogs={recentLogs}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'risk' && (
          <CheckoutRiskSimulator
            onDecisionMade={fetchGlobalData}
          />
        )}

        {activeTab === 'listing' && (
          <ListingConsolePage
            onDecisionMade={fetchGlobalData}
          />
        )}

        {activeTab === 'reviews' && (
          <ReviewModerationPage />
        )}

        {activeTab === 'audit' && (
          <AuditTrailPage />
        )}

        {activeTab === 'guardrails' && (
          <GuardrailsPage />
        )}
      </main>

      {/* Persistent Enterprise Footer */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--bg-footer)] py-4 text-center text-xs text-[var(--text-muted)] transition-colors duration-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-[var(--text-secondary)] font-medium">SentinelGuard Trust & Safety Engine • AI Build 2026</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Region: India (IN-CENTRAL-1)</span>
            <span>DPDP Act 2023 Compliant</span>
            <span>Latency SLA: &lt;250ms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
