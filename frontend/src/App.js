import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider , useAuth } from "./context/AuthContext.js"; // ✅ Fixed this line

// Import your context and components
import Login from "./Login/Login.js";
import Home from "./pages/Home.js";

import SALayout from "./layout/SALayout.js";
import SADashboard from "./sa/SADashboard.jsx";
import MilestoneDataReport from "./sa/MilestoneDataReport.js";
import SAProjects from "./sa/SAProjects.jsx";
import SAMilestones from "./sa/SAMilestones.jsx";
import MasterDataReport from "./sa/MasterDataReport.js";
import SAEmployees from "./sa/SAEmployees.jsx";

import EmployeeLayout from "./layout/EmployeeLayout.jsx";
import EmployeeDashboard from "./employee/EmployeeDashboard.jsx";
// Helper for protected routes

function RequireAuth({ children }) {
  const { username, password } = useAuth();
  if (!username || !password) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppContent() {
  const { username, password } = useAuth(); // "logged in" if non-empty

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            !username || !password ? <Login /> : <Navigate to="/home" replace />
          }
        />
        <Route
          path="/home"
          element={
            <RequireAuth>
              <Home />
            </RequireAuth>
          }
        />
        <Route
          element={
            <RequireAuth>
              <SALayout />
            </RequireAuth>
          }
        >
          <Route path="/sadashboard" element={<SADashboard />} />
          <Route path="/saprojects" element={<SAProjects />} />
          <Route path="/samilestones" element={<SAMilestones />} />
          <Route path="/saemployees" element={<SAEmployees />} />
          <Route path="/masterdatareport" element={<MasterDataReport />} />
          <Route path ="/milestonedatareport" element={<MilestoneDataReport />} />
        </Route>
        <Route element={<RequireAuth><EmployeeLayout /></RequireAuth>}>
          <Route path="/employeedashboard" element={<EmployeeDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
