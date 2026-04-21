"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check localStorage on mount
    const storedUser = localStorage.getItem("admin_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock Validation
    let role = null;
    let name = "";
    
    if (email === "admin@admin.com" && password === "admin") {
      role = "Admin";
      name = "System Admin";
    } else if (email === "manager@manager.com" && password === "manager") {
      role = "Manager";
      name = "Staff Manager";
    } else if (email === "user@user.com" && password === "user") {
      role = "User";
      name = "Normal User";
    } else {
      // Check if user was signed up recently
      const savedMocks = JSON.parse(localStorage.getItem("mock_db") || "{}");
      if (savedMocks[email] && savedMocks[email].password === password) {
        role = "User";
        name = savedMocks[email].name;
      } else {
        toast.error("Invalid credentials.");
        return false;
      }
    }

    const userData = { email, role, name };
    setUser(userData);
    localStorage.setItem("admin_user", JSON.stringify(userData));
    toast.success(`Logged in as ${role}`);
    router.push("/");
    return true;
  };

  const signup = (name, email, password) => {
    // Save to mock fake DB
    const savedMocks = JSON.parse(localStorage.getItem("mock_db") || "{}");
    if (savedMocks[email] || email === "admin@admin.com" || email === "manager@manager.com" || email === "user@user.com") {
      toast.error("Email already in use.");
      return false;
    }
    
    savedMocks[email] = { name, password };
    localStorage.setItem("mock_db", JSON.stringify(savedMocks));
    
    // Auto login
    const userData = { email, role: "User", name };
    setUser(userData);
    localStorage.setItem("admin_user", JSON.stringify(userData));
    toast.success(`Account created successfully!`);
    router.push("/");
    return true;
  };

  const updateProfile = (newName) => {
    if (!user) return false;
    const updatedUser = { ...user, name: newName };
    setUser(updatedUser);
    localStorage.setItem("admin_user", JSON.stringify(updatedUser));
    
    // Attempt to persist the name change back to mock_db if it was a signed-up user.
    const savedMocks = JSON.parse(localStorage.getItem("mock_db") || "{}");
    if (savedMocks[user.email]) {
      savedMocks[user.email].name = newName;
      localStorage.setItem("mock_db", JSON.stringify(savedMocks));
    }
    
    toast.success("Profile updated successfully");
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("admin_user");
    toast.success("Successfully logged out");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, updateProfile, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
