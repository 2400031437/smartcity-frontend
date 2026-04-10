import React from "react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const isAdmin = currentUser?.role === "ADMIN" || currentUser?.role === "admin";
  return (
    <div style={{ height:"56px", background:"linear-gradient(135deg,#1d4ed8,#16a34a)", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 24px", color:"white", fontFamily:"'Segoe UI',sans-serif" }}>
      <div />
      <div style={{ display:"flex", alignItems:"center", gap:"16px" }}>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:"14px", fontWeight:"700" }}>{currentUser?.name}</div>
          <div style={{ fontSize:"11px", opacity:0.8 }}>{isAdmin ? "Admin Account" : "User Account"}</div>
        </div>
        <button onClick={logout} style={{ background:"rgba(255,255,255,0.2)", border:"none", color:"white", padding:"6px 16px", borderRadius:"6px", cursor:"pointer", fontSize:"13px", fontWeight:"600" }}>
          → Logout
        </button>
      </div>
    </div>
  );
}