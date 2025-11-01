import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";

function Home() {
  const navigate = useNavigate();
  const { role, username } = useAuth();

  useEffect(() => {
    console.log("Current role:", role); // Debug log

    if (role === "SYSTEM_ADMIN") {
      navigate("/sadashboard", { replace: true });
    } else if (role === "EMPLOYEE") {
      navigate("/employeedashboard", { replace: true });
    } else {
      console.log("Unknown role:", role);
      navigate("/", { replace: true });
    }
  }, [navigate, role]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <p className="text-gray-600 text-xl">Redirecting to your dashboard...</p>
      <p className="text-sm text-gray-500">Role: {role}</p> {/* Debug info */}
    </div>
  );
}

export default Home;
