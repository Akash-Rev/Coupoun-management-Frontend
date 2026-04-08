import api from "./axiosInstance";

export const register = async (name, email, ph_no, password) => {
  const res = await api.post("/auth/register", { name, email, ph_no, password });
  return res.data;
};

export const login = async (email, password) => {

  const form = new URLSearchParams();
  form.append("username", email);
  form.append("password", password);

  const res = await api.post("/auth/login", form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  return res.data;
};

const tokenManager = {
  getAccessToken : () => localStorage.getItem("access_token"),
  getRefreshToken : () => localStorage.getItem("refresh_token"),
  
  setTokens : (access_token, refresh_token) => {
    localStorage.setItem("access_token", access_token);
    localStorage.setItem("refresh_token", refresh_token);
  },
  clearTokens : () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  },
  isTokenExpired : (token) => {
    if (!token) return true;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  },
  getRoleFromToken : (token = null) => {
    const accessToken = token || tokenManager.getAccessToken();
    if (!accessToken) return null;
    try {
      const payload = JSON.parse(atob(accessToken.split(".")[1]));
      return payload.role;
    } catch {
      return null;
    }
  },
} 

export default tokenManager;



