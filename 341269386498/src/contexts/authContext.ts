import { createContext } from "react";

// 由于此项目不需要用户认证，暂时保留但不使用
export const AuthContext = createContext({
  isAuthenticated: false,
  setIsAuthenticated: (value: boolean) => {},
  logout: () => {},
});