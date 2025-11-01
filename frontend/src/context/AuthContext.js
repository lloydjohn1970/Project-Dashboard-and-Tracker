import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('auth');
    return saved ? JSON.parse(saved) : { username: "", password: "", role: "" };
  });

  useEffect(() => {
    localStorage.setItem('auth', JSON.stringify(auth));
  }, [auth]);

  const login = (username, password, role) => {
    const authData = { username, password, role };
    setAuth(authData);
  };

  const logout = () => {
    setAuth({ username: "", password: "", role: "" });
    localStorage.removeItem('auth');
  };

  const isAuthenticated = () => {
    return auth.username && auth.password && auth.role;
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
