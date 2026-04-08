import { createContext, useContext, useState } from "react";
import { login as apiLogin, register as apiRegister } from "../services/auth"

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    
    const token = localStorage.getItem("access_token");
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return { token, role: payload.role };
    } catch {
      return { token, role: null };
    }
  });

  const login = async (email, password) => {

    const res = await apiLogin(email, password);
    const { access_token } = res;
    const role = JSON.parse(atob(access_token.split(".")[1])).role;
    
    localStorage.setItem("access_token", access_token);
    setUser({ token: access_token, role });

  };

  const register = async (name, email, ph_no, password) => {
    
    const res = await apiRegister(name, email, ph_no, password);
    const { access_token } = res;
    const role = JSON.parse(atob(access_token.split(".")[1])).role;

    localStorage.setItem("access_token", access_token);
    
    setUser({ token: access_token, role });
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
