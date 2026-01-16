import { createContext, useContext, useEffect, useState } from "react";
import { login, logout, register, verify } from "../services/authSerivces";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // for initial verification
  const [authLoading, setAuthLoading] = useState(false); // for login/register actions
  const [error, setError] = useState("");

  // 🔹 Verify user when app loads
  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      const result = await verify();
      if (result.success) {
        setUser(result.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  // 🔹 Handle Login
  const handleLogin = async (data) => {
    setAuthLoading(true);
    setError("");
    const result = await login(data);

    if (result.success) {
      setUser(result.user);
    } else {
      setError(result.error);
    }
    setAuthLoading(false);
    return result;
  };

  // 🔹 Handle Register
  const handleRegister = async (data) => {
    setAuthLoading(true);
    setError("");
    const result = await register(data);
    if (!result.success) {
      setError(result.error);
    }
    setAuthLoading(false);
    return result;
  };

  // 🔹 Handle Logout
  const handleLogout = async () => {
    await logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authLoading,
        error,
        handleLogin,
        handleRegister,
        handleLogout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
