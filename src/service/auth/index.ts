import http from "..";
import { LoginData, LoginResponse } from "./type";

namespace auth {
  const dataKey = "app.data";
  const tokenKey = "app.token";

  export const saveToken = (token: string) => {
    localStorage.setItem(tokenKey, token);
  };

  export const remToken = () => {
    localStorage.removeItem(tokenKey);
  };

  export const hasToken = () => !!localStorage.getItem(tokenKey);

  export const getToken = () => localStorage.getItem(tokenKey);

  export const setData = (names: string[]) => {
    if (names && names.length > 0) {
      localStorage.setItem(dataKey, JSON.stringify(names));
    }
  };

  export const getData = (): string[] => {
    if (typeof window !== "undefined") {
      const data = localStorage.getItem(dataKey);
      if (data) {
        return JSON.parse(data);
      }
    }
    return [];
  };

  export const login = (body: LoginData) =>
    http.post<LoginResponse>("services/auth/login", {
      body,
    });
}

export default auth;
