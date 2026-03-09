import { createContext, useEffect, useState } from "react";
import client, { setAuthToken } from "../api/client";

export const AuthContext = createContext(null);

const storageKey = "job-platform-auth";

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : { token: "", user: null };
  });

  useEffect(() => {
    if (auth.token) {
      localStorage.setItem(storageKey, JSON.stringify(auth));
    } else {
      localStorage.removeItem(storageKey);
    }

    setAuthToken(auth.token);
  }, [auth]);

  async function signup(payload) {
    const response = await client.post("/auth/signup", payload);
    setAuth(response.data);
  }

  async function login(payload) {
    const response = await client.post("/auth/login", payload);
    setAuth(response.data);
  }

  function logout() {
    setAuth({ token: "", user: null });
  }

  return (
    <AuthContext.Provider value={{ auth, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
