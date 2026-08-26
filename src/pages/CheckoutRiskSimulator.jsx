import React, { useState } from 'react';
import { 
  Zap, 
  ShieldAlert, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  HelpCircle, 
  RefreshCw, 
  Send,
  ShoppingBag,
  Gauge,
  Sparkles
} from 'lucide-react';
import OrchestratorVisualizer from '../components/OrchestratorVisualizer';

export default function CheckoutRiskSimulator({ onDecisionMade }) {
  const [formData, setFormData] = useState({
    buyer_name: "Vikram Malhotra",
    buyer_history_orders: 0,
    account_age_days: 2,
    item_name: "Apple iPhone 15 Pro Max 256GB",
    item_value: 134900,
    cod_flag: true,
    delivery_address_type: "FORWARDER_SUSPICIOUS",
    return_history_rate: 0.75,
    order_velocity_1h: 6,
    seller_tier: "small"
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [orchestratorTrace, setOrchestratorTrace] = useState(null);

  const presets = [
    {
      label: "🚨 Flagged COD Whale Order",
      desc: "₹1.34L iPhone, COD, New account (2d), Freight Forwarder, Velocity 6/hr",
      data: {
        buyer_name: "Vikram Malhotra (Velocity Spike)",
        buyer_history_orders: 0,
        account_age_days: 2,
        item_name: "Apple iPhone 15 Pro Max 256GB",
        item_value: 134900,
        cod_flag: true,
        delivery_address_type: "FORWARDER_SUSPICIOUS",
        return_history_rate: 0.75,
        order_velocity_1h: 6,
        seller_tier: "small"
      }
    },
    {
      label: "✅ Clean Verified Customer",
      desc: "₹29,990 Sony Headphones, Prepaid, 42 past orders, Residential, 0% returns",
      data: {
        buyer_name: "Priya Patel (Prime User)",
        buyer_history_orders: 42,
        account_age_days: 650,
        item_name: "Sony WH-1000XM5 Headphones",
        item_value: 29990,
        cod_flag: false,
        delivery_address_type: "RESIDENTIAL",
        return_history_rate: 0.02,
        order_velocity_1h: 1,
        seller_tier: "enterprise"
      }
    },
    {
      label: "⚠️ Suspicious Return Velocity",
      desc: "₹16,995 Jordan Sneakers, 55% return rate history, Velocity 4/hr",
      data: {
        buyer_name: "Rohan Verma",
        buyer_history_orders: 4,
        account_age_days: 45,
        item_name: "Nike Air Jordan 1 Retro High",
        item_value: 16995,
        cod_flag: true,
        delivery_address_type: "COMMERCIAL",
        return_history_rate: 0.55,
        order_velocity_1h: 4,
        seller_tier: "medium"
      }
    }
  ];

  const handleEvaluate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pipeline_type: "CHECKOUT_ORDER",
          payload: formData
        })
      });
      const data = await res.json();
      setResult(data.result);
      setOrchestratorTrace(data.steps);
      if (onDecisionMade) onDecisionMade();
    } catch (err) {
      console.error("Evaluation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const score = result?.risk_score ?? 0.88;
  const isBlock = (result?.decision || 'BLOCK') === 'BLOCK';
  const isApprove = result?.decision === 'APPROVE';
  const isFlag = result?.decision === 'FLAG_HUMAN_REVIEW';

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 font-mono text-xs font-bold border border-blue-500/30">
              Agent 1 • Checkout Risk Engine
            </span>
            <span className="text-xs text-[var(--text-secondary)]">Deterministic Real-Time Guardrail</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-heading)] mt-1">Interactive Checkout Risk Simulator</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Tweak buyer velocity, COD exposure, and address parameters live. The agent scores transactions in under 250ms with full SHAP attribution.
          </p>
        </div>

        {/* Live Stopwatch Counter Header */}
        <div className="flex items-center gap-3 bg-[var(--bg-card)] border border-[var(--border-color)] px-4 py-2.5 rounded-xl shadow-sm">
          <Clock className="w-5 h-5 text-blue-500 animate-spin" style={{ animationDuration: '6s' }} />
          <div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">Response Latency</div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {result ? `${result.latency_ms} ms` : '18.4 ms'}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono border border-emerald-500/30 font-bold">
                ✓ &lt; 250ms SLA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Presets Bar */}
      <div className="glass-panel p-4 rounded-xl border-[var(--border-color)]">
        <div className="flex items-center gap-2 mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Quick Load Test Presets (Click to break/test live):</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setFormData(p.data)}
              className="p-3 rounded-lg bg-[var(--bg-card-subtle)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] hover:border-blue-500/50 text-left transition cursor-pointer group shadow-sm"
            >
              <div className="text-xs font-bold text-[var(--text-heading)] group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-between">
                <span>{p.label}</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1 line-clamp-2 leading-relaxed">{p.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Form & Result Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-6 glass-panel rounded-xl p-5 border-[var(--border-color)] space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <h3 className="text-sm font-bold text-[var(--text-heading)] flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-blue-500" />
              <span>Order Parameters</span>
            </h3>
            <span className="text-xs text-[var(--text-muted)]">Simulate incoming checkout payload</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Buyer Name */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Buyer Name</label>
              <input
                type="text"
                value={formData.buyer_name}
                onChange={(e) => setFormData({ ...formData, buyer_name: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
              />
            </div>

            {/* Item Name */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Item Title</label>
              <input
                type="text"
                value={formData.item_name}
                onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
              />
            </div>

            {/* Item Value */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Item Value (INR ₹)</label>
              <input
                type="number"
                value={formData.item_value}
                onChange={(e) => setFormData({ ...formData, item_value: parseFloat(e.target.value) || 0 })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs font-mono focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
              />
            </div>

            {/* COD Toggle */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Payment Method</label>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, cod_flag: !formData.cod_flag })}
                className={`w-full py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-between transition cursor-pointer shadow-sm ${
                  formData.cod_flag
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                }`}
              >
                <span>{formData.cod_flag ? '⚠️ Cash on Delivery (COD)' : '🔒 Prepaid (3D-Secure)'}</span>
                <span className="text-[10px] underline font-bold">Toggle</span>
              </button>
            </div>

            {/* Delivery Address Type */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Delivery Destination Type</label>
              <select
                value={formData.delivery_address_type}
                onChange={(e) => setFormData({ ...formData, delivery_address_type: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
              >
                <option value="RESIDENTIAL">Verified Residential Address</option>
                <option value="COMMERCIAL">Standard Commercial Office</option>
                <option value="FORWARDER_SUSPICIOUS">Freight Forwarder Warehouse (High Risk)</option>
                <option value="REMOTE_PO_BOX">Remote Unverified PO Box</option>
              </select>
            </div>

            {/* Seller Size Tier */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Seller Size Tier</label>
              <select
                value={formData.seller_tier}
                onChange={(e) => setFormData({ ...formData, seller_tier: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
              >
                <option value="small">Small Seller (&lt;₹50k/mo)</option>
                <option value="medium">Medium Seller (₹50k - ₹10L/mo)</option>
                <option value="enterprise">Enterprise Brand Tier</option>
              </select>
            </div>
          </div>

          {/* Sliders for Velocity & Returns */}
          <div className="space-y-3 pt-2.5 border-t border-[var(--border-color)]">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[var(--text-secondary)]">1-Hour Order Velocity Spike:</span>
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{formData.order_velocity_1h} orders / hr</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.order_velocity_1h}
                onChange={(e) => setFormData({ ...formData, order_velocity_1h: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-[var(--bg-card-subtle)] border border-[var(--border-color)] rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[var(--text-secondary)]">Historical Return / Refund Rate:</span>
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{Math.round(formData.return_history_rate * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={formData.return_history_rate}
                onChange={(e) => setFormData({ ...formData, return_history_rate: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-[var(--bg-card-subtle)] border border-[var(--border-color)] rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Account Age (Days)</label>
                <input
                  type="number"
                  value={formData.account_age_days}
                  onChange={(e) => setFormData({ ...formData, account_age_days: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Buyer Past Orders</label>
                <input
                  type="number"
                  value={formData.buyer_history_orders}
                  onChange={(e) => setFormData({ ...formData, buyer_history_orders: parseInt(e.target.value) || 0 })}
                  className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleEvaluate}
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>{loading ? "Evaluating Neural Weights..." : "Run Risk Scoring Agent (Sub-250ms Live)"}</span>
          </button>
        </div>

        {/* Right Column: Instant Live Output & SHAP Feature Influence */}
        <div className="lg:col-span-6 space-y-4">
          {/* Decision Outcome Card */}
          <div className={`glass-panel rounded-xl p-5 border transition ${
            isBlock ? 'border-rose-500/50 glow-rose' :
            isApprove ? 'border-emerald-500/50 glow-emerald' :
            'border-amber-500/50 glow-amber'
          }`}>
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-blue-500" />
                <h3 className="text-sm font-bold text-[var(--text-heading)]">Autonomous Decision Card</h3>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                ID: {result?.decision_id || "DEC-RSK-99021"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* Score Dial & Decision Badge */}
              <div className="text-center sm:text-left">
                <div className="text-xs text-[var(--text-secondary)] font-medium">Predicted Risk Score</div>
                <div className="text-4xl font-extrabold font-mono text-[var(--text-heading)] mt-1">
                  {score.toFixed(2)}
                  <span className="text-lg text-[var(--text-muted)] font-normal"> / 1.0</span>
                </div>
                <div className="mt-3">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wide border ${
                    isBlock ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40' :
                    isApprove ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40' :
                    'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  }`}>
                    {isBlock && <ShieldAlert className="w-4 h-4" />}
                    {isApprove && <CheckCircle className="w-4 h-4" />}
                    {isFlag && <AlertTriangle className="w-4 h-4" />}
                    <span>DECISION: {result?.decision || 'BLOCK'}</span>
                  </span>
                </div>
              </div>

              {/* Action Recommendation */}
              <div className="p-3.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)] space-y-2">
                <div className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Enforcement Action:
                </div>
                <p className="text-xs text-[var(--text-heading)] font-medium leading-relaxed">
                  {result?.recommended_action || "Auto-Block & Restrict Payment to Prepaid 3DS Only"}
                </p>
                <div className="text-[10px] text-[var(--text-muted)] flex items-center justify-between pt-1.5 border-t border-[var(--border-color)]">
                  <span>SHA-256 Hash:</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400">{result?.sha256_hash?.slice(0, 14) || "e3b0c44298fc1c"}...</span>
                </div>
              </div>
            </div>
          </div>

          {/* SHAP-Style Explainability Bar Chart (Top 3 Contributing Features) */}
          <div className="glass-panel rounded-xl p-5 border-[var(--border-color)]">
            <div className="flex items-center justify-between mb-3 border-b border-[var(--border-color)] pb-2.5">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-purple-500 dark:text-purple-400" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)]">
                  Top 3 Contributing Factors (Explainability)
                </h4>
              </div>
              <span className="text-[10px] text-[var(--text-muted)]">SHAP-Style Feature Attributions</span>
            </div>

            <div className="space-y-3">
              {(result?.top_contributing_factors || [
                { factor: "Extreme 1hr Velocity Spike (6 orders/hr)", impact: "+0.32", direction: "RISK_INCREASING", weight: 0.32 },
                { factor: "High-Value COD (₹1,34,900) with Brand New Account (2d)", impact: "+0.35", direction: "RISK_INCREASING", weight: 0.35 },
                { factor: "Address matches known Freight Forwarder warehouse", impact: "+0.28", direction: "RISK_INCREASING", weight: 0.28 }
              ]).map((factor, idx) => {
                const isRiskInc = factor.direction === "RISK_INCREASING" || factor.impact.startsWith('+');
                const absImpact = Math.min(100, Math.abs(parseFloat(factor.impact || factor.weight)) * 200);
                return (
                  <div key={idx} className="p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-[var(--text-heading)] font-medium">{factor.factor}</span>
                      <span className={`font-mono font-bold px-1.5 py-0.5 rounded text-[11px] ${
                        isRiskInc ? 'text-rose-700 dark:text-rose-400 bg-rose-500/10' : 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10'
                      }`}>
                        {factor.impact}
                      </span>
                    </div>
                    {/* Visual Influence Bar */}
                    <div className="w-full bg-[var(--border-subtle)] h-1.5 rounded-full overflow-hidden flex">
                      <div
                        className={`h-full rounded-full ${isRiskInc ? 'bg-rose-500' : 'bg-emerald-500'}`}
                        style={{ width: `${absImpact}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Agent Orchestrator Pipeline Visualizer */}
      <OrchestratorVisualizer pipelineType="CHECKOUT_ORDER" steps={orchestratorTrace || []} />
    </div>
  );
}
