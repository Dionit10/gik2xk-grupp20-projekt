import { createContext, useContext, useState, useEffect } from "react";
import { loginUser as apiLogin, registerUser as apiRegister } from "../services/api";
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const s = sessionStorage.getItem("user"), t = sessionStorage.getItem("token");
    if (s && t) { setUser(JSON.parse(s)); setToken(t); }
    setLoading(false);
  }, []);
  const login = async (email, password) => {
    const r = await apiLogin(email, password);
    setUser(r.user); setToken(r.token);
    sessionStorage.setItem("user", JSON.stringify(r.user));
    sessionStorage.setItem("token", r.token);
    return r;
  };
  const register = async (userData) => { await apiRegister(userData); return await login(userData.email, userData.password); };
  const logout = () => { setUser(null); setToken(null); sessionStorage.removeItem("user"); sessionStorage.removeItem("token"); };
  return <AuthContext.Provider value={{ user, token, loading, isLoggedIn: !!user, isAdmin: user?.role === "admin", login, register, logout }}>{children}</AuthContext.Provider>;
}
