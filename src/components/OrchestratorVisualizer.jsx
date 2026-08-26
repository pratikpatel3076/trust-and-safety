import React from 'react';
import { ArrowRight, Cpu, Clock } from 'lucide-react';

export default function OrchestratorVisualizer({ pipelineType = "CHECKOUT_ORDER", steps = [], isRunning = false, result = null }) {
  const defaultSteps = [
    { step: 1, agent: "Orchestrator Router", status: "COMPLETED", action: "Ingest payload & validate India Data Residency", latency_ms: 2.1 },
    { step: 2, agent: pipelineType === "CHECKOUT_ORDER" ? "Risk Scoring Agent" : (pipelineType === "LISTING_PRE_PUB" ? "Authenticity Agent" : "Review Moderation Agent"), status: "COMPLETED", action: "Execute neural scoring & feature attribution", latency_ms: 18.4 },
    { step: 3, agent: "Guardrail Policy Engine", status: "COMPLETED", action: "Evaluate latency SLA (<250ms) & seller fairness checks", latency_ms: 1.5 },
    { step: 4, agent: "Deterministic Audit Logger", status: "COMPLETED", action: "Generate SHA-256 hash & commit to SQLite audit ledger", latency_ms: 3.2 }
  ];

  const activeSteps = steps.length > 0 ? steps : defaultSteps;
  const totalLatency = activeSteps.reduce((acc, curr) => acc + (curr.latency_ms || 0), 0);

  return (
    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-sm transition-colors duration-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-[var(--border-color)] pb-2.5">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-blue-500 animate-pulse" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)]">
            Multi-Agent Orchestration Flow
          </h4>
          <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono font-semibold">
            {pipelineType}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          <span className="text-[var(--text-secondary)]">Total Pipeline Latency:</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{totalLatency.toFixed(1)} ms</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
            ✓ &lt;250ms SLA
          </span>
        </div>
      </div>

      {/* Visual Stepper Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 relative">
        {activeSteps.map((step, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg border transition duration-200 relative ${
              isRunning && idx === 1
                ? 'border-blue-500 bg-blue-500/10 shadow-md shadow-blue-500/10 animate-pulse'
                : 'border-[var(--border-color)] bg-[var(--bg-card-subtle)] hover:border-[var(--border-medium)]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                  {step.step}
                </span>
                <span className="text-xs font-semibold text-[var(--text-heading)] truncate max-w-[130px]">
                  {step.agent}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[var(--text-muted)] bg-[var(--bg-card)] px-1.5 py-0.5 rounded border border-[var(--border-color)]">
                {step.latency_ms}ms
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
              {step.action}
            </p>

            {idx < activeSteps.length - 1 && (
              <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
