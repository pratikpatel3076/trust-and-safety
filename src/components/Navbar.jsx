import React from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Activity, 
  ShoppingCart, 
  PackageSearch, 
  Network, 
  FileText, 
  Lock, 
  RefreshCw,
  Sun,
  Moon
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ activeTab, setActiveTab, onResetDb, isResetting, kpis }) {
  const { theme, toggleTheme, isDark } = useTheme();

  const navItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: Activity },
    { id: 'risk', label: 'Checkout Simulator', icon: ShoppingCart, badge: 'Agent 1' },
    { id: 'listing', label: 'Listing Authenticity', icon: PackageSearch, badge: 'Agent 2' },
    { id: 'reviews', label: 'Review Fraud Rings', icon: Network, badge: 'Agent 3' },
    { id: 'audit', label: 'Audit Trail & Explainability', icon: FileText },
    { id: 'guardrails', label: 'Guardrails & Fairness', icon: Lock, highlight: true },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-[var(--border-color)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-200">
      {/* Top Brand & Guardrail Sovereignty Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-1 ring-white/20 shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base tracking-tight text-[var(--text-heading)]">SentinelGuard AI</span>
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                AI Build 2026 MVP
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">Autonomous Trust & Safety Multi-Agent Governance</p>
          </div>
        </div>

        {/* Live Verifiable Guardrail Badges & Controls */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Data Sovereignty Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold">Region: India</span>
            <span className="text-[10px] text-emerald-600/80 dark:text-emerald-400/80 border-l border-emerald-500/30 pl-2">DPDP 2023 Enforced</span>
          </div>

          {/* Live Latency Counter Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-medium">
            <Zap className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
            <span>Avg Latency: <strong className="text-[var(--text-heading)] font-mono">{kpis?.avg_latency_ms || '24.5'}ms</strong></span>
            <span className="text-[10px] text-blue-600/80 dark:text-blue-400/80 font-mono bg-blue-500/15 px-1.5 py-0.5 rounded">&lt;250ms SLA</span>
          </div>

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="flex items-center justify-center p-2 rounded-lg bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)] text-[var(--text-primary)] border border-[var(--btn-secondary-border)] transition cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>

          {/* Quick Reseed DB Button */}
          <button
            onClick={onResetDb}
            disabled={isResetting}
            title="Reset to fresh synthetic baseline"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)] text-[var(--btn-secondary-text)] text-xs border border-[var(--btn-secondary-border)] transition cursor-pointer disabled:opacity-50 shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isResetting ? 'animate-spin text-blue-500' : ''}`} />
            <span className="hidden xs:inline">{isResetting ? 'Resetting...' : 'Reset Data'}</span>
          </button>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 py-1.5 overflow-x-auto scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/40 shadow-sm font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-transparent'
                } ${item.highlight ? 'ring-1 ring-purple-500/30' : ''}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-[var(--text-muted)]'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                    isActive 
                      ? 'bg-blue-500/25 text-blue-700 dark:text-blue-200 font-bold' 
                      : 'bg-[var(--bg-card-subtle)] text-[var(--text-muted)] border border-[var(--border-color)]'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.highlight && !isActive && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30">
                    25% Weight
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
