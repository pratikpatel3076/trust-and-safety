import React, { useState, useEffect } from 'react';
import { 
  Network, 
  Users, 
  Clock, 
  Filter
} from 'lucide-react';
import OrchestratorVisualizer from '../components/OrchestratorVisualizer';

export default function ReviewModerationPage() {
  const [networkData, setNetworkData] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState('ring_alpha');
  const [selectedProduct, setSelectedProduct] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNetworkData();
  }, [selectedProduct]);

  const fetchNetworkData = async () => {
    setLoading(true);
    try {
      const url = selectedProduct === 'ALL' ? '/api/reviews/network' : `/api/reviews/network?product=${encodeURIComponent(selectedProduct)}`;
      const res = await fetch(url);
      const data = await res.json();
      setNetworkData(data);
      if (data.nodes && data.nodes.length > 0 && !selectedNode) {
        setSelectedNode(data.nodes[0]);
      }
    } catch (err) {
      console.error("Network fetch failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const activeClusterInfo = networkData?.clusters?.find(c => c.id === selectedCluster) || networkData?.clusters?.[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-700 dark:text-purple-400 font-mono text-xs font-bold border border-purple-500/30">
              Agent 3 • Graph Moderation
            </span>
            <span className="text-xs text-[var(--text-secondary)]">Sybil Fraud Ring Detection</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-heading)] mt-1">Reviewer Fraud Ring Network Graph</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Coordinated fraud rings detected via topological cluster analysis: shared IP subnets, burst posting windows (&lt;15 min), and NLP cosine text similarity.
          </p>
        </div>

        {/* Product Filter */}
        <div className="flex items-center gap-2 bg-[var(--bg-card)] border border-[var(--border-color)] px-3 py-1.5 rounded-xl shadow-sm">
          <Filter className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          <span className="text-xs text-[var(--text-secondary)]">Catalog Target:</span>
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="bg-[var(--input-bg)] border border-[var(--input-border)] rounded text-xs text-[var(--input-text)] px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-purple-500"
          >
            <option value="ALL">All Products (Full Graph)</option>
            <option value="Rolex">Rolex Submariner Watch</option>
            <option value="Sony">Sony WH-1000XM5</option>
            <option value="Apple">Apple AirPods Pro</option>
            <option value="Jordan">Jordan 1 Retro</option>
          </select>
        </div>
      </div>

      {/* Cluster Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {(networkData?.clusters || []).map((cluster) => {
          const isSelected = selectedCluster === cluster.id;
          const isAlpha = cluster.id === 'ring_alpha';
          const isBravo = cluster.id === 'ring_bravo';

          return (
            <button
              key={cluster.id}
              onClick={() => {
                setSelectedCluster(cluster.id);
                const firstNode = networkData?.nodes?.find(n => n.cluster_id === cluster.id);
                if (firstNode) setSelectedNode(firstNode);
              }}
              className={`p-3.5 rounded-xl border text-left transition cursor-pointer shadow-sm ${
                isSelected
                  ? isAlpha ? 'bg-rose-500/10 border-rose-500 shadow-md shadow-rose-500/10' :
                    isBravo ? 'bg-amber-500/10 border-amber-500 shadow-md shadow-amber-500/10' :
                    'bg-emerald-500/10 border-emerald-500 shadow-md shadow-emerald-500/10'
                  : 'bg-[var(--bg-card)] border-[var(--border-color)] hover:border-[var(--border-medium)]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  isAlpha ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300' :
                  isBravo ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300' :
                  'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                }`}>
                  {cluster.id.toUpperCase()} ({cluster.member_count} Nodes)
                </span>
                <span className="text-xs font-mono font-bold text-[var(--text-secondary)]">{cluster.shared_subnet}</span>
              </div>
              <h4 className="text-xs font-bold text-[var(--text-heading)] truncate mt-1">{cluster.name}</h4>
              <div className="text-[11px] text-[var(--text-secondary)] mt-1 flex items-center justify-between">
                <span>Burst: <strong className="text-[var(--text-heading)]">{cluster.burst_interval}</strong></span>
                <span>NLP Sim: <strong className="text-[var(--text-heading)]">{cluster.text_similarity}</strong></span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Graph & Cluster Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive SVG Network Graph */}
        <div className="lg:col-span-8 glass-panel rounded-xl p-4 border-[var(--border-color)] flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-2.5 border-b border-[var(--border-color)]">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-heading)]">
              <Network className="w-4 h-4 text-purple-500" />
              <span>Interactive Topology Graph (Click any node to inspect)</span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Ring Alpha (5-Star)
              </span>
              <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Ring Bravo (1-Star)
              </span>
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Organic
              </span>
            </div>
          </div>

          {/* SVG Canvas */}
          <div className="relative w-full h-[440px] bg-[var(--svg-bg)] rounded-lg border border-[var(--border-color)] overflow-hidden flex items-center justify-center transition-colors duration-200">
            {loading ? (
              <div className="text-xs text-[var(--text-muted)] flex items-center gap-2">
                <Clock className="w-4 h-4 animate-spin text-purple-500" />
                <span>Computing Reviewer Adjacency Matrix...</span>
              </div>
            ) : (
              <svg className="w-full h-full" viewBox="0 0 800 500">
                <defs>
                  {/* Background Grid Pattern */}
                  <pattern id="graph-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--border-color)" strokeWidth="1" />
                  </pattern>
                  {/* Glowing Filter */}
                  <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                <rect width="100%" height="100%" fill="url(#graph-grid)" />

                {/* Draw Cluster Boundary Zones */}
                <ellipse cx="220" cy="260" rx="110" ry="110" fill="rgba(239, 68, 68, 0.06)" stroke="rgba(239, 68, 68, 0.4)" strokeDasharray="4,4" />
                <text x="220" y="385" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="bold">
                  Sybil Ring Alpha (192.168.4.0/24)
                </text>

                <ellipse cx="580" cy="200" rx="90" ry="90" fill="rgba(249, 115, 22, 0.06)" stroke="rgba(249, 115, 22, 0.4)" strokeDasharray="4,4" />
                <text x="580" y="305" textAnchor="middle" fill="#f97316" fontSize="11" fontWeight="bold">
                  Smear Ring Bravo (10.45.12.0/24)
                </text>

                {/* Edges */}
                {networkData?.edges?.map((edge, idx) => {
                  const src = networkData.nodes.find(n => n.id === edge.source);
                  const tgt = networkData.nodes.find(n => n.id === edge.target);
                  if (!src || !tgt) return null;

                  const isHighlighted = selectedCluster === edge.cluster_id;

                  return (
                    <line
                      key={idx}
                      x1={src.x}
                      y1={src.y}
                      x2={tgt.x}
                      y2={tgt.y}
                      stroke={edge.color}
                      strokeWidth={isHighlighted ? 2.5 : 1}
                      strokeOpacity={isHighlighted ? 0.85 : 0.3}
                      strokeDasharray={edge.cluster_id === 'organic' ? "3,3" : "none"}
                    />
                  );
                })}

                {/* Nodes */}
                {networkData?.nodes?.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  const isAlpha = node.cluster_id === 'ring_alpha';
                  const isBravo = node.cluster_id === 'ring_bravo';
                  const fillColor = isAlpha ? '#ef4444' : isBravo ? '#f97316' : '#10b981';

                  return (
                    <g
                      key={node.id}
                      onClick={() => {
                        setSelectedNode(node);
                        setSelectedCluster(node.cluster_id);
                      }}
                      className="cursor-pointer transition-transform duration-200"
                    >
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="20"
                          fill="none"
                          stroke={fillColor}
                          strokeWidth="2.5"
                          className="animate-ping"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? "14" : "10"}
                        fill={fillColor}
                        stroke="var(--bg-card)"
                        strokeWidth="2.5"
                        filter={isAlpha || isBravo ? "url(#glow-red)" : undefined}
                      />
                      <text
                        x={node.x}
                        y={node.y + 24}
                        textAnchor="middle"
                        fill="var(--text-secondary)"
                        fontSize="9.5"
                        fontWeight="600"
                      >
                        {node.name.split('_')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
        </div>

        {/* Cluster & Selected Node Inspection Drawer */}
        <div className="lg:col-span-4 space-y-4">
          {/* Cluster Summary Header */}
          <div className="glass-panel rounded-xl p-4 border-[var(--border-color)]">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5 mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-purple-500" />
                <span>Cluster Forensic Profile</span>
              </h3>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-700 dark:text-purple-300">
                {activeClusterInfo?.severity}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <span className="text-[var(--text-secondary)]">Shared IP Subnet:</span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{activeClusterInfo?.shared_subnet}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <span className="text-[var(--text-secondary)]">Burst Time Window:</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{activeClusterInfo?.burst_interval}</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <span className="text-[var(--text-secondary)]">Semantic Text Sim:</span>
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{activeClusterInfo?.text_similarity}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)]">
                <span className="text-[11px] text-[var(--text-secondary)] block mb-1">Enforced Action:</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{activeClusterInfo?.action_taken}</span>
              </div>
            </div>
          </div>

          {/* Selected Reviewer Deep Dive */}
          {selectedNode && (
            <div className="glass-panel rounded-xl p-4 border-[var(--border-color)] space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)]">
                  Node: {selectedNode.name}
                </h4>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedNode.is_sybil ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30' :
                  'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                }`}>
                  {selectedNode.is_sybil ? 'SYBIL BOT' : 'ORGANIC USER'}
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>IP Address:</span>
                  <span className="font-mono text-[var(--text-heading)] font-semibold">{selectedNode.ip}</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Fake Probability:</span>
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{((selectedNode.fake_score || 0.95) * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between text-[var(--text-secondary)]">
                  <span>Average Rating:</span>
                  <span className="font-mono text-amber-500">{'★'.repeat(Math.round(selectedNode.avg_rating || 5))} ({selectedNode.avg_rating || 5}/5)</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold text-[var(--text-secondary)] block mb-1">Sample Review Ingestion:</span>
                <p className="text-[11px] text-[var(--text-primary)] p-2.5 rounded-lg bg-[var(--bg-card-subtle)] border border-[var(--border-color)] italic leading-relaxed">
                  "{selectedNode.sample_snippet}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <OrchestratorVisualizer pipelineType="REVIEW_FRAUD_BURST" />
    </div>
  );
}
