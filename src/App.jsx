import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { getSettingsByGroup } from './services/api';

// 1. Import your ProtectedRoute component
import ProtectedRoute from "./components/ProtectedRoute";

// Page Imports
import Welcome from "./pages/Welcome";
import About from "./pages/About";
import Documentation from "./pages/Documentation";
import Login from "./pages/login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminDashboard from "./pages/AdminDashboard";
import ResidentDashboard from "./pages/ResidentDashboard";
import Contact from "./pages/Contact";
import CollectorDashboard from "./pages/CollectorDashboard";

function App() {
  useEffect(() => {
    const syncTheme = async () => {
      try {
        const response = await getSettingsByGroup("system");
        // Safe navigation in case response data is missing
        const isDark = response?.data?.data?.dark_mode === "true";
        
        if (isDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } catch (err) {
        // Fallback to local storage if API fails or is offline
        const localTheme = localStorage.getItem("theme");
        if (localTheme === "dark") document.documentElement.classList.add("dark");
      }
    };

    syncTheme();
  }, []);

  return (
    <Router>
      <Routes>
        {/* --- Public Routes (Accessible to everyone) --- */}
        <Route path="/" element={<Welcome />} />
        <Route path="/about" element={<About />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* --- Protected Routes (Login Required) --- */}
        {/* The ProtectedRoute component will check for 'token' in localStorage */}
        <Route 
          path="/admin-dashboard/*" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/resident-dashboard/*" 
          element={
            <ProtectedRoute>
              <ResidentDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/collector-dashboard/*" 
          element={
            <ProtectedRoute>
              <CollectorDashboard />
            </ProtectedRoute>
          } 
        />

        {/* --- Catch-all Fallback --- */}
        {/* Redirects unknown URLs back home to avoid white screens */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;