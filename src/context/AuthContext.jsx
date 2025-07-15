// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'jobSeeker' or 'employer'

  useEffect(() => {
    const storedAuth = localStorage.getItem("jobPortalAuth");
    if (storedAuth) {
      const { user, userType } = JSON.parse(storedAuth);
      setUser(user);
      setUserType(userType);
    }
  }, []);

  const login = (userData, type) => {
    setUser(userData);
    setUserType(type);
    localStorage.setItem(
      "jobPortalAuth",
      JSON.stringify({
        user: userData,
        userType: type,
      })
    );
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    localStorage.removeItem("jobPortalAuth");
  };

  return (
    <AuthContext.Provider value={{ user, userType, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
