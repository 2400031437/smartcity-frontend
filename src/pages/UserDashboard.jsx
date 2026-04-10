import React from "react";
import { useApp } from "../context/AppContext";

export default function UserDashboard({ onNavigate }) {
  const { currentUser, publicServices, amenities, infrastructure, issues } = useApp();
  const pending = issues.filter(i => i.status === "pending").length;
  const inProgress = issues.filter(i => i.status === "in-progress").length;
  const resolved = issues.filter(i => i.status === "resolved").length;
  const avgRating = amenities.length
    ? (amenities.reduce((a, b) => a + (b.rating || 0), 0) / amenities.length).toFixed(1) : "0.0";

  return (
    <div style={styles.container}>
      <div style={styles.welcome}>
        <h1 style={styles.welcomeTitle}>Welcome, {currentUser?.name}!</h1>
        <p style={styles.welcomeSub}>Access city information, report issues, and help make our city better.</p>
      </div>
      <div style={styles.cards}>
        {[
          { title: "Search City Details", desc: "Browse public services and amenities", icon: "🔍",
            color: "#2563EB", bg: "#eff6ff", page: "search",
            items: [`${publicServices.length} public services available`, `${amenities.length} amenities to explore`, `${infrastructure.length} infrastructure details`] },
          { title: "Report Issue", desc: "Help improve city services", icon: "⚠",
            color: "#f97316", bg: "#fff7ed", page: "report",
            items: ["Report infrastructure problems", "Track your reports", `${pending + inProgress} pending issues`] },
          { title: "View Amenities", desc: "Explore city facilities", icon: "📍",
            color: "#16a34a", bg: "#f0fdf4", page: "amenities",
            items: ["Discover nearby amenities", "Share your feedback", `Average rating: ${avgRating}/5`] },
        ].map((card) => (
          <div key={card.page} style={{ ...styles.card, borderTop: `4px solid ${card.color}` }}
            onClick={() => onNavigate(card.page)}>
            <div style={styles.cardHeader}>
              <div style={{ ...styles.cardIcon, background: card.bg }}>{card.icon}</div>
              <div>
                <div style={styles.cardTitle}>{card.title}</div>
                <div style={styles.cardDesc}>{card.desc}</div>
              </div>
            </div>
            <ul style={styles.cardList}>{card.items.map(it => <li key={it}>• {it}</li>)}</ul>
          </div>
        ))}
      </div>
      <div style={styles.statsRow}>
        <div style={styles.statsCard}>
          <h3 style={styles.statsTitle}>📈 City Statistics</h3>
          <p style={styles.statsDesc}>Current city services overview</p>
          {[
            { label: "🏛 Public Services", val: publicServices.length, color: "#2563EB" },
            { label: "📍 Amenities", val: amenities.length, color: "#16a34a" },
            { label: "🔧 Infrastructure", val: infrastructure.length, color: "#7c3aed" },
          ].map(s => (
            <div key={s.label} style={styles.statItem}>
              <span>{s.label}</span>
              <span style={{ fontWeight: "800", fontSize: "20px", color: s.color }}>{s.val}</span>
            </div>
          ))}
        </div>
        <div style={styles.statsCard}>
          <h3 style={styles.statsTitle}>👥 Community Impact</h3>
          <p style={styles.statsDesc}>Issue resolution tracking</p>
          {[
            { label: "⏰ Pending Issues", val: pending, color: "#f97316" },
            { label: "🔑 In Progress", val: inProgress, color: "#2563EB" },
            { label: "✅ Resolved", val: resolved, color: "#16a34a" },
          ].map(s => (
            <div key={s.label} style={styles.statItem}>
              <span>{s.label}</span>
              <span style={{ fontWeight: "800", fontSize: "20px", color: s.color }}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  welcome: { background: "linear-gradient(135deg, #2563EB, #16a34a)", borderRadius: "12px", padding: "32px", color: "white", marginBottom: "24px" },
  welcomeTitle: { fontSize: "28px", fontWeight: "800", margin: "0 0 8px 0" },
  welcomeSub: { margin: 0, opacity: 0.9 },
  cards: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "24px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", cursor: "pointer" },
  cardHeader: { display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "12px" },
  cardIcon: { borderRadius: "8px", padding: "10px", fontSize: "20px" },
  cardTitle: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  cardDesc: { fontSize: "13px", color: "#666" },
  cardList: { listStyle: "none", margin: 0, padding: 0, fontSize: "13px", color: "#555" },
  statsRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  statsCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  statsTitle: { fontWeight: "700", margin: "0 0 4px 0", fontSize: "15px" },
  statsDesc: { color: "#666", fontSize: "13px", margin: "0 0 16px 0" },
  statItem: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f9fafb", padding: "10px 14px", borderRadius: "8px", marginBottom: "8px", fontSize: "14px" },
};
