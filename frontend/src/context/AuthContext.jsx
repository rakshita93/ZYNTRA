import { createContext, useContext, useState, useEffect } from "react";
import { STORAGE_KEYS } from "../utils/constants";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) || "";
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      // Check if backend API is reachable
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setToken(data.token);
        return { success: true, user: data.user };
      }
    } catch {
      // Fallback for standalone frontend mode
    }

    // Local authentication fallback
    const isAdmin = email.toLowerCase().includes("admin");
    const mockUser = {
      id: isAdmin ? "admin-1" : "user-1",
      name: isAdmin ? "Zyntra Administrator" : email.split("@")[0].replace(".", " "),
      email: email,
      role: isAdmin ? "admin" : "customer",
      phone: "+91 98765 43210",
      addresses: [
        {
          id: "addr-1",
          name: "Home",
          street: "42, MG Road, Residency Area",
          city: "Bengaluru",
          state: "Karnataka",
          pincode: "560001",
          phone: "+91 98765 43210",
          isDefault: true,
        },
      ],
    };

    const mockToken = "mock-jwt-" + Date.now();
    setUser(mockUser);
    setToken(mockToken);
    return { success: true, user: mockUser };
  };

  const register = async (userData) => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setToken(data.token);
        return { success: true, user: data.user };
      }
    } catch {
      // Fallback
    }

    const newUser = {
      id: "user-" + Date.now(),
      name: userData.name || "Customer",
      email: userData.email,
      role: "customer",
      phone: userData.phone || "+91 98765 00000",
      addresses: [],
    };
    const mockToken = "mock-jwt-" + Date.now();
    setUser(newUser);
    setToken(mockToken);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      return updated;
    });
  };

  const addAddress = (address) => {
    setUser((prev) => {
      if (!prev) return prev;
      const newAddress = {
        id: "addr-" + Date.now(),
        ...address,
        isDefault: prev.addresses?.length === 0,
      };
      return {
        ...prev,
        addresses: [...(prev.addresses || []), newAddress],
      };
    });
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
export default AuthContext;
