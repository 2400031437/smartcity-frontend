import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ReportIssue() {
  const { addIssue, issues } = useApp();
  const [form, setForm] = useState({ type: "", title: "", location: "", description: "", reportedBy: "" });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.type || !form.title || !form.location || !form.description) { alert("Please fill all required fields"); return; }
    setLoading(true);
    const result = await addIssue(form);
    if (result.success) {
      setSuccess(true);
      setForm({ type: "", title: "", location: "", description: "", reportedBy: "" });
      setTimeout(() => setSuccess(false), 3000);
    }
    setLoading(false);
  };

  const getStatusColor = (s) => s === "pending" ? "#f97316" : s === "in-progress" ? "#2563EB" : "#16a34a";

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Report Public Service Issue</h1>
      <p style={styles.subtitle}>Help us improve city services by reporting problems or concerns</p>
      <div style={styles.layout}>
        <div style={styles.formSection}>
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>⚠ Issue Report Form</h3>
            <p style={styles.formDesc}>Please provide detailed information about the issue</p>
            {success && <div style={styles.success}>✅ Issue reported successfully! Thank you for helping improve our city.</div>}
            <form onSubmit={handleSubmit}>
              <div style={styles.field}>
                <label style={styles.label}>Issue Type *</label>
                <select style={styles.select} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option value="">Select issue type</option>
                  {["Road","Utilities","Parks","Public Safety","Waste Management","Water Supply","Other"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Issue Title *</label>
                <input style={styles.input} placeholder="Brief description of the issue" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Location *</label>
                <input style={styles.input} placeholder="Enter exact location or address" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Issue Description *</label>
                <textarea style={styles.textarea} placeholder="Provide detailed information about the issue..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Your Name (Optional)</label>
                <input style={styles.input} placeholder="Enter your name" value={form.reportedBy} onChange={e => setForm({ ...form, reportedBy: e.target.value })} />
              </div>
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? "Submitting..." : "✈ Submit Report"}
              </button>
            </form>
          </div>
        </div>
        <div style={styles.sidebar}>
          <div style={styles.guideCard}>
            <h3 style={{ fontWeight: "700", fontSize: "14px", color: "#1d4ed8", margin: "0 0 12px 0" }}>Reporting Guidelines</h3>
            <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "13px", color: "#1d4ed8", lineHeight: "1.8" }}>
              <li>Be specific about the exact location of the issue</li>
              <li>Provide clear and detailed description</li>
              <li>Include timing information if relevant</li>
              <li>Choose the most appropriate category</li>
              <li>Track your report status in the dashboard</li>
            </ul>
          </div>
          <div style={styles.recentCard}>
            <h3 style={{ fontWeight: "700", fontSize: "14px", margin: "0 0 4px 0" }}>Recent Reports</h3>
            <p style={{ color: "#666", fontSize: "12px", margin: "0 0 16px 0" }}>Latest issues from the community</p>
            {issues.slice(0, 5).map(issue => (
              <div key={issue.id} style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <span style={{ color: getStatusColor(issue.status), fontSize: "16px" }}>⚠</span>
                <div>
                  <div style={{ fontWeight: "600", fontSize: "13px" }}>{issue.title}</div>
                  <span style={{ background: getStatusColor(issue.status) + "20", color: getStatusColor(issue.status), padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: "600" }}>{issue.status}</span>
                  <div style={{ fontSize: "12px", color: "#888" }}>{issue.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "24px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  layout: { display: "grid", gridTemplateColumns: "1fr 320px", gap: "24px" },
  formSection: {},
  formCard: { background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  formTitle: { fontWeight: "700", fontSize: "16px", margin: "0 0 4px 0" },
  formDesc: { color: "#666", fontSize: "13px", margin: "0 0 20px 0" },
  success: { background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#16a34a", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" },
  field: { marginBottom: "16px" },
  label: { display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" },
  select: { width: "100%", padding: "11px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", background: "white", outline: "none" },
  input: { width: "100%", padding: "11px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box", background: "#f9fafb" },
  textarea: { width: "100%", padding: "11px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", minHeight: "100px", resize: "vertical", boxSizing: "border-box", background: "#f9fafb", fontFamily: "inherit" },
  submitBtn: { width: "100%", padding: "14px", background: "#dc2626", color: "white", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "700", cursor: "pointer" },
  sidebar: { display: "flex", flexDirection: "column", gap: "16px" },
  guideCard: { background: "#eff6ff", borderRadius: "12px", padding: "20px" },
  recentCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
};
