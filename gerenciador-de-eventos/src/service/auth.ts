import api from "./api";

export interface User {
  id?: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  type: string; // Bearer
  user: User;
}

export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  });

  const { token, user } = response.data;

  localStorage.setItem("token", token); // ✅ SEM Bearer
  localStorage.setItem("user", JSON.stringify(user));

  return response.data;
};

export const register = async (
  name: string,
  email: string,
  password: string,
  confirmPassword: string
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/register", {
    name,
    email,
    password,
    confirmPassword,
  });

  const { token, user } = response.data;

  localStorage.setItem("token", token); // ✅ SEM Bearer
  localStorage.setItem("user", JSON.stringify(user));

  return response.data;
};