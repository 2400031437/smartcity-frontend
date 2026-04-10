import React from "react";

export default function Sidebar({ currentPage, onNavigate, isAdmin }) {
  const userLinks = [
    { id:"dashboard", label:"Dashboard", icon:"⊞" },
    { id:"search",    label:"Search City Details", icon:"🔍" },
    { id:"report",    label:"Report Issue", icon:"⚠" },
    { id:"amenities", label:"View Amenities", icon:"📍" },
  ];
  const adminLinks = [
    { id:"dashboard",      label:"Dashboard", icon:"⊞" },
    { id:"manage",         label:"Manage City Information", icon:"📄" },
    { id:"services",       label:"Public Services", icon:"🏛" },
    { id:"infrastructure", label:"Infrastructure", icon:"🔧" },
  ];
  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div style={{ width:"240px", minHeight:"100vh", background:"white", borderRight:"1px solid #e5e7eb", display:"flex", flexDirection:"column", fontFamily:"'Segoe UI',sans-serif" }}>
      <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"18px 16px", background:"linear-gradient(135deg,#1d4ed8,#16a34a)", color:"white" }}>
        <div style={{ background:"rgba(255,255,255,0.2)", borderRadius:"8px", padding:"6px", display:"flex" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <path d="M9 9h2M13 9h2M9 13h2M13 13h2"/>
          </svg>
        </div>
        <div>
          <div style={{ fontSize:"12px", fontWeight:"700" }}>Smart City Application</div>
          <div style={{ fontSize:"10px", opacity:0.8 }}>Managing cities for a better tomorrow</div>
        </div>
      </div>
      <nav style={{ display:"flex", flexDirection:"column", padding:"12px 8px", flex:1 }}>
        {links.map(link => (
          <button key={link.id}
            style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 12px", borderRadius:"8px", border:"none", cursor:"pointer", textAlign:"left", fontSize:"14px", fontWeight:"500", marginBottom:"2px", background: currentPage===link.id ? "linear-gradient(135deg,#2563EB,#16a34a)" : "transparent", color: currentPage===link.id ? "white" : "#374151" }}
            onClick={() => onNavigate(link.id)}>
            <span style={{ fontSize:"16px", width:"20px", textAlign:"center" }}>{link.icon}</span>
            {link.label}
          </button>
        ))}
      </nav>
    </div>
  );
}