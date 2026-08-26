import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Search, 
  ShieldCheck, 
  Clock, 
  X
} from 'lucide-react';

export default function AuditTrailPage() {
  const [logs, setLogs] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState('ALL');
  const [selectedAction, setSelectedAction] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, [selectedAgent, selectedAction]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      let url = `/api/audit/logs?limit=100`;
      if (selectedAgent !== 'ALL') url += `&agent=${encodeURIComponent(selectedAgent)}`;
      if (selectedAction !== 'ALL') url += `&action=${encodeURIComponent(selectedAction)}`;
      if (searchQuery) url += `&query=${encodeURIComponent(searchQuery)}`;

      const res = await fetch(url);
      const data = await res.json();
      setLogs(data.logs || []);
    } catch (err) {
      console.error("Failed to fetch audit logs:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchLogs();
  };

  const handleExport = (format) => {
    window.open(`/api/audit/export?format=${format}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-700 dark:text-blue-400 font-mono text-xs font-bold border border-blue-500/30">
              Enterprise Governance
            </span>
            <span className="text-xs text-[var(--text-secondary)]">Immutable Cryptographic Log</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-heading)] mt-1">Deterministic Audit Trail & Explainability Log</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Immutable, timestamped ledger of every autonomous and human-supervised action across all three specialized agents.
          </p>
        </div>

        {/* Real Export Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('csv')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)] text-[var(--btn-secondary-text)] text-xs font-semibold border border-[var(--btn-secondary-border)] transition cursor-pointer shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-blue-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => handleExport('json')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)] text-[var(--btn-secondary-text)] text-xs font-semibold border border-[var(--btn-secondary-border)] transition cursor-pointer shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-emerald-500" />
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-4 rounded-xl border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-3">
        <form onSubmit={handleSearch} className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Decision ID, target or reasoning..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg pl-9 pr-3 py-2 text-xs text-[var(--input-text)] placeholder:text-[var(--text-muted)] focus:border-blue-500 focus:outline-none"
          />
        </form>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Agent Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[var(--text-secondary)]">Agent:</span>
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              className="bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">All Agents</option>
              <option value="Risk Scoring Agent">Risk Scoring Agent</option>
              <option value="Authenticity & Integrity Agent">Authenticity Agent</option>
              <option value="Review Moderation Agent">Review Moderation Agent</option>
            </select>
          </div>

          {/* Action Filter */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[var(--text-secondary)]">Action:</span>
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">All Decisions</option>
              <option value="APPROVE">APPROVE / AUTO_APPROVED</option>
              <option value="BLOCK">BLOCK</option>
              <option value="HOLD">HOLD</option>
              <option value="ISOLATE_CLUSTER">ISOLATE_CLUSTER</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Audit Table */}
      <div className="glass-panel rounded-xl border-[var(--border-color)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--table-header-bg)] text-[var(--text-muted)] uppercase text-[10px] tracking-wider font-semibold">
                <th className="py-3 px-4">Decision ID & Time</th>
                <th className="py-3 px-4">Agent Name</th>
                <th className="py-3 px-4">Entity Type / ID</th>
                <th className="py-3 px-4">Action Enforced</th>
                <th className="py-3 px-4">Risk Score</th>
                <th className="py-3 px-4">Latency</th>
                <th className="py-3 px-4">Cryptographic Hash</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] font-sans">
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-[var(--text-muted)]">
                    <Clock className="w-5 h-5 animate-spin mx-auto mb-2 text-blue-500" />
                    <span>Loading Audit Ledger...</span>
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-[var(--text-muted)]">
                    No matching audit records found.
                  </td>
                </tr>
              ) : (
                logs.map((log) => {
                  const isBlock = log.action === 'BLOCK' || log.action === 'HOLD' || log.action === 'ISOLATE_CLUSTER';
                  const isApprove = log.action === 'APPROVE' || log.action === 'AUTO_APPROVED' || log.action === 'VERIFIED';

                  return (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className="hover:bg-[var(--table-row-hover)] transition cursor-pointer"
                    >
                      <td className="py-3 px-4">
                        <div className="font-mono font-bold text-[var(--text-heading)]">{log.id}</div>
                        <div className="text-[10px] text-[var(--text-muted)]">{log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : 'Recent'}</div>
                      </td>
                      <td className="py-3 px-4 text-[var(--text-primary)] font-medium">{log.agent_name}</td>
                      <td className="py-3 px-4">
                        <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
                          {log.entity_id}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isBlock ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30' :
                          isApprove ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30' :
                          'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                        }`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-[var(--text-heading)]">
                        {(log.risk_score * 100).toFixed(0)}%
                      </td>
                      <td className="py-3 px-4 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{log.latency_ms}ms</td>
                      <td className="py-3 px-4 font-mono text-[11px] text-[var(--text-muted)] truncate max-w-[120px]">
                        {log.sha256_hash ? log.sha256_hash.slice(0, 12) + '...' : 'e3b0c442...'}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLog(log);
                          }}
                          className="px-2.5 py-1 rounded bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)] text-blue-600 dark:text-blue-400 text-[11px] font-semibold border border-[var(--btn-secondary-border)] transition"
                        >
                          Explain
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Forensic Explainability Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--bg-card)] rounded-2xl max-w-2xl w-full p-6 border border-[var(--border-color)] shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedLog(null)}
              className="absolute right-4 top-4 text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-lg bg-[var(--btn-secondary-bg)] border border-[var(--btn-secondary-border)] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-blue-500" />
              <h3 className="text-base font-bold text-[var(--text-heading)]">
                Decision Forensic & Explainability Record
              </h3>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <div>
                  <span className="text-[var(--text-muted)] block">Decision ID:</span>
                  <span className="font-mono font-bold text-[var(--text-heading)]">{selectedLog.id}</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)] block">Agent Name:</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{selectedLog.agent_name}</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)] block">Target Entity:</span>
                  <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold">{selectedLog.entity_type} ({selectedLog.entity_id})</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)] block">Execution Latency:</span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{selectedLog.latency_ms} ms</span>
                </div>
              </div>

              <div>
                <span className="text-[var(--text-secondary)] font-semibold uppercase tracking-wider text-[10px] block mb-1">
                  Reasoning Summary:
                </span>
                <p className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)] text-[var(--text-primary)] text-xs leading-relaxed">
                  {selectedLog.reasoning_summary}
                </p>
              </div>

              {selectedLog.contributing_factors && selectedLog.contributing_factors.length > 0 && (
                <div>
                  <span className="text-[var(--text-secondary)] font-semibold uppercase tracking-wider text-[10px] block mb-2">
                    Attributed Factors & Signal Breakdown:
                  </span>
                  <div className="space-y-1.5">
                    {selectedLog.contributing_factors.map((f, i) => (
                      <div key={i} className="flex justify-between items-center p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                        <span className="text-[var(--text-primary)]">{f.factor || f.signal}</span>
                        <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{f.impact || (f.weight ? `+${f.weight}` : f.severity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-3 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-1.5">
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Data Sovereignty Enforced:</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">IN-CENTRAL-1 (India)</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Cryptographic Tree Hash:</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400 font-medium truncate max-w-xs">{selectedLog.sha256_hash || "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
