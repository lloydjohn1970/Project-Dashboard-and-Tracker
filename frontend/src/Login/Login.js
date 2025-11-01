import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js"; // <-- make sure this exists!
import "../index.css";

function Login({ onLoginSuccess }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // In your Login.js file

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 1. Manually create the Basic Auth token.
      // btoa() is a browser function that Base64-encodes a string.
      const credentials = btoa(`${username}:${password}`);

      // 2. Make the fetch request with the correct headers object.
      const res = await fetch("http://localhost:8080/user", {
        method: 'GET', // Explicitly set the method
        headers: {
          // This is the correct way to send Basic Auth with fetch
          'Authorization': `Basic ${credentials}`
        }
      });
  
      if (res.ok) { // res.ok checks for a successful status (like 200)
        const userData = await res.json(); // Get the user data from the response
        
        if (userData && userData.role) {
          // Save the successful credentials and role to your context
          login(username, password, userData.role);
          setError("");
          if (onLoginSuccess) onLoginSuccess();
        } else {
          setError("Login successful, but could not determine user role.");
        }
      } else {
        // This will catch 401 Unauthorized and other errors
        setError("Invalid username or password");
      }
    } catch (err) {
      console.error("Login request failed:", err);
      setError("An error occurred. Please try again.");
    }
  };
  

  return (
    <div className="flex h-screen bg-gradient-to-r from-indigo-100 to-blue-200">
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center px-12">
        <img
          src="FIST.png"
          alt="Project Management"
          className="rounded-xl w-3/4"
        />
      </div>
      <div className="flex-1 flex flex-col justify-center px-12 bg-white rounded-l-3xl lg:rounded-l-none lg:shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">Project Management System</h1>
        {error && (
          <p className="text-sm mb-4 text-red-500">{error}</p>
        )}
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <label className="mb-2 font-medium text-gray-700">Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            className="p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <label className="mb-2 font-medium text-gray-700">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
