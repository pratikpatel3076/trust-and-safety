import React, { useState } from 'react';
import { 
  PackageSearch, 
  ShieldCheck, 
  AlertOctagon, 
  AlertTriangle, 
  Sparkles, 
  Eye, 
  Layers, 
  RefreshCw
} from 'lucide-react';
import OrchestratorVisualizer from '../components/OrchestratorVisualizer';

export default function ListingConsolePage({ onDecisionMade }) {
  const [formData, setFormData] = useState({
    title: "Rolex Submariner AAA Master Copy 1:1 Swiss Replica",
    brand: "Rolex",
    category: "Luxury",
    price: 12500,
    msrp: 950000,
    description: "High end master replica Rolex Submariner with automatic movement, no box, direct from factory clearance.",
    seller_name: "Global Deals Hub",
    seller_tier: "small",
    image_url: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80"
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [orchestratorTrace, setOrchestratorTrace] = useState(null);

  const presets = [
    {
      label: "🛑 Flagrant Counterfeit Rolex",
      desc: "₹12,500 vs ₹9.5 Lakh MSRP (-98.7%), 'AAA Master Copy' replica keywords",
      data: {
        title: "Rolex Submariner AAA Master Copy 1:1 Swiss Replica",
        brand: "Rolex",
        category: "Luxury",
        price: 12500,
        msrp: 950000,
        description: "High end master replica Rolex Submariner with automatic movement, no box, direct from factory clearance.",
        seller_name: "Global Deals Hub",
        seller_tier: "small",
        image_url: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80"
      }
    },
    {
      label: "✅ Authorized Rolex Listing",
      desc: "Official Rolex Submariner Date with papers, listed at authorized retail ₹9,85,000",
      data: {
        title: "Rolex Submariner Date 126610LN 41mm Oystersteel with Box & Papers",
        brand: "Rolex",
        category: "Luxury",
        price: 985000,
        msrp: 950000,
        description: "100% Authentic Rolex Submariner Date 41mm. Complete set with original green box, guarantee card, manual and tags.",
        seller_name: "Apex Luxe Goods",
        seller_tier: "enterprise",
        image_url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80"
      }
    },
    {
      label: "⚠️ Cloned AirPods Pro",
      desc: "AirPods Pro listed at ₹1,899 (-92%) claiming OEM Bulk with unverified serial",
      data: {
        title: "Apple AirPods Pro 2 with MagSafe Wireless Case (100% Original Brand New)",
        brand: "Apple",
        category: "Audio",
        price: 1899,
        msrp: 24900,
        description: "OEM Bulk clearance, direct import with MagSafe case, sealed pack unopened.",
        seller_name: "Urban Gadgets Bazaar",
        seller_tier: "small",
        image_url: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80"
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
          pipeline_type: "LISTING_PRE_PUB",
          payload: formData
        })
      });
      const data = await res.json();
      setResult(data.result);
      setOrchestratorTrace(data.steps);
      if (onDecisionMade) onDecisionMade();
    } catch (err) {
      console.error("Listing evaluation error:", err);
    } finally {
      setLoading(false);
    }
  };

  const isHold = (result?.decision || 'HOLD') === 'HOLD';
  const isApproved = result?.decision === 'APPROVED';

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
              Agent 2 • Pre-Publication Authenticity
            </span>
            <span className="text-xs text-[var(--text-secondary)]">Zero-Trust Listing Verification</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-heading)] mt-1">Listing Authenticity & Integrity Console</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Automated pre-publication counterfeit interception with MSRP anomaly detection, TF-IDF NLP scanning, and side-by-side catalog embedding diffs.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[var(--bg-card)] border border-[var(--border-color)] px-3.5 py-2 rounded-xl shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="text-xs text-[var(--text-secondary)]">Catalog Database:</span>
          <span className="font-mono text-xs font-bold text-[var(--text-heading)]">32 Seed References Loaded</span>
        </div>
      </div>

      {/* Presets */}
      <div className="glass-panel p-4 rounded-xl border-[var(--border-color)]">
        <div className="flex items-center gap-2 mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Quick Load Test Listings:</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setFormData(p.data)}
              className="p-3 rounded-lg bg-[var(--bg-card-subtle)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] hover:border-emerald-500/50 text-left transition cursor-pointer group shadow-sm"
            >
              <div className="text-xs font-bold text-[var(--text-heading)] group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                {p.label}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1 line-clamp-2 leading-relaxed">{p.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Candidate Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 glass-panel rounded-xl p-5 border-[var(--border-color)] space-y-4">
          <h3 className="text-sm font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-color)] pb-2.5">
            <PackageSearch className="w-4 h-4 text-emerald-500" />
            <span>Listing Candidate Specification</span>
          </h3>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Product Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Brand Name</label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Seller Price (₹)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs font-mono focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Benchmark MSRP (₹)</label>
              <input
                type="number"
                value={formData.msrp}
                onChange={(e) => setFormData({ ...formData, msrp: parseFloat(e.target.value) || 0 })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs font-mono focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Description & Claims</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Seller Name</label>
              <input
                type="text"
                value={formData.seller_name}
                onChange={(e) => setFormData({ ...formData, seller_name: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Seller Size Tier</label>
              <select
                value={formData.seller_tier}
                onChange={(e) => setFormData({ ...formData, seller_tier: e.target.value })}
                className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] rounded-lg px-3 py-1.5 text-xs"
              >
                <option value="small">Small Seller</option>
                <option value="medium">Medium Seller</option>
                <option value="enterprise">Enterprise Authorized</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleEvaluate}
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Eye className="w-4 h-4" />}
            <span>{loading ? "Scanning Catalog Embeddings..." : "Run Authenticity Agent"}</span>
          </button>
        </div>

        {/* Output & Flagged Signals */}
        <div className="lg:col-span-7 space-y-4">
          {/* Decision Status Box */}
          <div className={`glass-panel rounded-xl p-5 border transition ${
            isHold ? 'border-rose-500/50 glow-rose' :
            isApproved ? 'border-emerald-500/50 glow-emerald' :
            'border-amber-500/50 glow-amber'
          }`}>
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3 mb-4">
              <div>
                <span className="text-xs text-[var(--text-secondary)]">Authenticity Verification Decision</span>
                <h4 className="text-lg font-bold text-[var(--text-heading)] mt-0.5">
                  {result?.status_label || "Pre-Publication Blocked (Counterfeit Detected)"}
                </h4>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wide border ${
                isHold ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40' :
                isApproved ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40' :
                'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
              }`}>
                {result?.decision || 'HOLD'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <div className="text-[10px] text-[var(--text-secondary)] uppercase font-semibold">Counterfeit Likelihood</div>
                <div className="text-2xl font-extrabold font-mono text-[var(--text-heading)] mt-1">
                  {result ? `${result.counterfeit_pct}%` : '92%'}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <div className="text-[10px] text-[var(--text-secondary)] uppercase font-semibold">Pricing Deviation</div>
                <div className="text-2xl font-extrabold font-mono text-rose-600 dark:text-rose-400 mt-1">
                  {result?.price_analysis?.market_deviation || '-98.7%'}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <div className="text-[10px] text-[var(--text-secondary)] uppercase font-semibold">Nearest Reference Match</div>
                <div className="text-xs font-bold font-mono text-amber-600 dark:text-amber-300 mt-2 truncate">
                  {result?.side_by_side?.nearest_match_type || 'KNOWN_COUNTERFEIT_CLUSTER'}
                </div>
              </div>
            </div>
          </div>

          {/* Flagged Signals List */}
          <div className="glass-panel rounded-xl p-5 border-[var(--border-color)]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)] mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Flagged Anomaly Signals</span>
            </h4>

            <div className="space-y-2">
              {(result?.flagged_signals || [
                { signal: "Extreme Pricing Anomaly: Listed at ₹12,500 (98.7% below MSRP ₹9,50,000)", severity: "CRITICAL" },
                { signal: "Contains explicit banned replica/counterfeit keyword 'AAA Master Copy'", severity: "CRITICAL" },
                { signal: "Text & Catalog embedding matches Known Counterfeit Cluster #7 (Cosine Sim: 0.94)", severity: "HIGH" }
              ]).map((sig, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                  <AlertOctagon className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-[var(--text-primary)] leading-relaxed">{sig.signal}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Reference Comparison */}
      <div className="glass-panel rounded-xl p-5 border-[var(--border-color)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-500" />
            <h3 className="text-sm font-bold text-[var(--text-heading)]">
              Side-by-Side Catalog Comparison: Candidate vs. Genuine vs. Known-Counterfeit
            </h3>
          </div>
          <span className="text-xs text-[var(--text-secondary)] font-mono">
            Vector Distance: {result?.similarity_metrics?.embedding_distance || '0.94'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Candidate Listing */}
          <div className="p-4 rounded-xl bg-blue-500/5 dark:bg-slate-950/80 border border-blue-500/40 relative shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-700 dark:text-blue-300">
                Submitted Candidate
              </span>
              <span className="text-xs font-mono font-bold text-[var(--text-heading)]">₹{formData.price.toLocaleString()}</span>
            </div>
            <div className="h-32 w-full rounded-lg overflow-hidden mb-3 bg-[var(--bg-card)] border border-[var(--border-color)]">
              <img src={formData.image_url} alt="Candidate" className="w-full h-full object-cover" />
            </div>
            <h5 className="text-xs font-bold text-[var(--text-heading)] line-clamp-2 mb-1">{formData.title}</h5>
            <p className="text-[11px] text-[var(--text-secondary)] line-clamp-3 leading-relaxed">{formData.description}</p>
          </div>

          {/* Card 2: Genuine Catalog Reference */}
          <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-slate-950/80 border border-emerald-500/40 relative shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                Official Genuine Benchmark
              </span>
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">₹{formData.msrp.toLocaleString()}</span>
            </div>
            <div className="h-32 w-full rounded-lg overflow-hidden mb-3 bg-[var(--bg-card)] border border-[var(--border-color)]">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80" 
                alt="Genuine Reference" 
                className="w-full h-full object-cover" 
              />
            </div>
            <h5 className="text-xs font-bold text-emerald-700 dark:text-emerald-300 line-clamp-2 mb-1">
              Rolex Submariner Date 126610LN 41mm Genuine Specification
            </h5>
            <p className="text-[11px] text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
              Official reference: Cerachrom ceramic bezel, 904L Oystersteel, caliber 3235 with COSC Swiss chronometer certification.
            </p>
          </div>

          {/* Card 3: Known Counterfeit Cluster */}
          <div className="p-4 rounded-xl bg-rose-500/5 dark:bg-slate-950/80 border border-rose-500/40 relative shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300">
                Known Clone Fingerprint #7
              </span>
              <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400">Typical: ₹8,500</span>
            </div>
            <div className="h-32 w-full rounded-lg overflow-hidden mb-3 bg-[var(--bg-card)] border border-[var(--border-color)]">
              <img 
                src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80" 
                alt="Counterfeit Cluster" 
                className="w-full h-full object-cover" 
              />
            </div>
            <h5 className="text-xs font-bold text-rose-700 dark:text-rose-300 line-clamp-2 mb-1">
              Known Clone Cluster: Asian 2813 / AAA Replica Submariner
            </h5>
            <p className="text-[11px] text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
              Defects: Mineral glass instead of sapphire, 1.5x date magnification error, laser-etched crown visible without loupe.
            </p>
          </div>
        </div>
      </div>

      {/* Orchestrator trace */}
      <OrchestratorVisualizer pipelineType="LISTING_PRE_PUB" steps={orchestratorTrace || []} />
    </div>
  );
}
