import React from "react";
import { useApp } from "../context/AppContext";

export default function AdminDashboard() {
  const { currentUser, publicServices, infrastructure, amenities, issues, feedback } = useApp();
  const pending = issues.filter(i => i.status === "pending").length;
  const inProgress = issues.filter(i => i.status === "in-progress").length;
  const resolved = issues.filter(i => i.status === "resolved").length;
  const operational = publicServices.filter(s => s.status === "operational").length;
  const opRate = publicServices.length ? Math.round((operational / publicServices.length) * 100) : 0;
  const condCounts = infrastructure.reduce((acc, i) => { acc[i.condition] = (acc[i.condition] || 0) + 1; return acc; }, {});
  const gc = (c) => c === "excellent" ? "#16a34a" : c === "good" ? "#374151" : c === "fair" ? "#f59e0b" : "#dc2626";
  const sc = (s) => s === "pending" ? "#f97316" : s === "in-progress" ? "#2563EB" : "#16a34a";

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      <p style={styles.subtitle}>Welcome back, {currentUser?.name}! Here's what's happening in the city today.</p>
      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, borderLeft: "4px solid #2563EB" }}>
          <div style={styles.statHeader}><span style={styles.statLabel}>City Information Overview</span><span style={{ fontSize: "24px" }}>📄</span></div>
          <div style={styles.statNum}>{publicServices.length + infrastructure.length + amenities.length}</div>
          <div style={styles.statDesc}>Total entries in system</div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <span style={styles.tag}>{publicServices.length} Services</span>
            <span style={styles.tag}>{infrastructure.length} Infrastructure</span>
          </div>
        </div>
        <div style={{ ...styles.statCard, borderLeft: "4px solid #16a34a" }}>
          <div style={styles.statHeader}><span style={styles.statLabel}>Public Services Status</span><span style={{ fontSize: "24px" }}>🏛</span></div>
          <div style={styles.statNum}>{operational}</div>
          <div style={styles.statDesc}>Services operational</div>
          <div style={{ fontSize: "12px", color: "#555", marginBottom: "6px" }}>Operational Rate <strong>{opRate}%</strong></div>
          <div style={{ background: "#f3f4f6", borderRadius: "4px", height: "8px" }}>
            <div style={{ background: "#16a34a", borderRadius: "4px", height: "8px", width: `${opRate}%` }} />
          </div>
        </div>
        <div style={{ ...styles.statCard, borderLeft: "4px solid #7c3aed" }}>
          <div style={styles.statHeader}><span style={styles.statLabel}>Infrastructure Monitoring</span><span style={{ fontSize: "24px" }}>🔧</span></div>
          <div style={styles.statNum}>{infrastructure.length}</div>
          <div style={styles.statDesc}>Assets monitored</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {Object.entries(condCounts).map(([k, v]) => (
              <span key={k} style={{ fontSize: "12px", color: gc(k) }}>● {k.charAt(0).toUpperCase() + k.slice(1)}: {v}</span>
            ))}
          </div>
        </div>
        <div style={{ ...styles.statCard, borderLeft: "4px solid #f97316" }}>
          <div style={styles.statHeader}><span style={styles.statLabel}>Reported Issues</span><span style={{ fontSize: "24px" }}>⚠</span></div>
          <div style={{ ...styles.statNum, color: "#f97316" }}>{pending}</div>
          <div style={styles.statDesc}>Pending resolution</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
            <div>In Progress: <strong style={{ color: "#2563EB" }}>{inProgress}</strong></div>
            <div>Resolved: <strong style={{ color: "#16a34a" }}>{resolved}</strong></div>
          </div>
        </div>
      </div>
      <div style={styles.bottomGrid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>⚠ Recent Issues</h3>
          <p style={styles.cardDesc}>Latest reported problems from citizens</p>
          {issues.slice(0, 3).map(issue => (
            <div key={issue.id} style={styles.listItem}>
              <div style={{ ...styles.iconBox, background: sc(issue.status) + "20" }}>🔧</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "600", fontSize: "13px", marginBottom: "4px" }}>
                  {issue.title}{" "}
                  <span style={{ background: sc(issue.status) + "20", color: sc(issue.status), padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: "600" }}>{issue.status}</span>
                </div>
                <div style={{ fontSize: "12px", color: "#888" }}>{issue.location}</div>
                <div style={{ fontSize: "12px", color: "#aaa" }}>{issue.date}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🔧 Infrastructure Status</h3>
          <p style={styles.cardDesc}>Recent infrastructure inspections</p>
          {infrastructure.slice(0, 3).map(item => (
            <div key={item.id} style={styles.listItem}>
              <div style={{ ...styles.iconBox, background: "#f5f3ff" }}>🔧</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "600", fontSize: "13px", marginBottom: "4px" }}>
                  {item.name}{" "}
                  <span style={{ background: gc(item.condition) + "20", color: gc(item.condition), padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: "600" }}>{item.condition}</span>
                </div>
                <div style={{ fontSize: "12px", color: "#888" }}>{item.type} - {item.location}</div>
                <div style={{ fontSize: "12px", color: "#aaa" }}>Inspected: {item.lastInspected}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", marginBottom: "24px" },
  statCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  statHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" },
  statLabel: { fontSize: "13px", color: "#666", fontWeight: "600" },
  statNum: { fontSize: "36px", fontWeight: "800", margin: "4px 0" },
  statDesc: { fontSize: "12px", color: "#888", marginBottom: "10px" },
  tag: { background: "#f3f4f6", padding: "3px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  bottomGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardTitle: { fontWeight: "700", fontSize: "15px", margin: "0 0 4px 0" },
  cardDesc: { color: "#666", fontSize: "13px", margin: "0 0 16px 0" },
  listItem: { display: "flex", gap: "12px", marginBottom: "14px" },
  iconBox: { borderRadius: "8px", padding: "8px", fontSize: "16px", height: "fit-content" },
};
