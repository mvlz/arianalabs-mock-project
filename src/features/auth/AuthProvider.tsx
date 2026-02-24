import { useState } from "react";
import { AuthContext } from "./auth-context";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<{
    username: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
    token?: string;
  } | null>(
    JSON.parse(localStorage.getItem("user") || "null"),
  );

  const login = (data: {
    username: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
    token?: string;
  }) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
