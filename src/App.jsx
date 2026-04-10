import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import UserDashboard from "./pages/UserDashboard";
import SearchCityDetails from "./pages/SearchCityDetails";
import ReportIssue from "./pages/ReportIssue";
import ViewAmenities from "./pages/ViewAmenities";
import AdminDashboard from "./pages/AdminDashboard";
import ManageCityInfo from "./pages/ManageCityInfo";
import PublicServicesAdmin from "./pages/PublicServicesAdmin";
import InfrastructureAdmin from "./pages/InfrastructureAdmin";

function AppContent() {
  const { currentUser, loading } = useApp();
  const [authPage, setAuthPage] = useState("login");
  const [currentPage, setCurrentPage] = useState("dashboard");

  if (!currentUser) {
    return authPage === "login"
      ? <LoginPage onNavigateRegister={() => setAuthPage("register")} />
      : <RegisterPage onNavigateLogin={() => setAuthPage("login")} />;
  }

  const isAdmin = currentUser.role === "ADMIN" || currentUser.role === "admin";

  const renderPage = () => {
    if (isAdmin) {
      switch (currentPage) {
        case "dashboard":      return <AdminDashboard />;
        case "manage":         return <ManageCityInfo />;
        case "services":       return <PublicServicesAdmin />;
        case "infrastructure": return <InfrastructureAdmin />;
        default:               return <AdminDashboard />;
      }
    }
    switch (currentPage) {
      case "dashboard":  return <UserDashboard onNavigate={setCurrentPage} />;
      case "search":     return <SearchCityDetails />;
      case "report":     return <ReportIssue />;
      case "amenities":  return <ViewAmenities />;
      default:           return <UserDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} isAdmin={isAdmin} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div style={{ flex: 1, background: "#f8fafc", overflowY: "auto" }}>
          {loading
            ? <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:"100%", fontSize:"18px", color:"#666" }}>⏳ Loading...</div>
            : renderPage()}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return <AppProvider><AppContent /></AppProvider>;
}