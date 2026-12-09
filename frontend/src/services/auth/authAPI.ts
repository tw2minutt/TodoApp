import {
  LoginInput,
  RegisterInput,
  RegisterResponse,
  LoginResponse,
  MeResponse,
} from "../../types/auth";

const API_URL = "http://localhost:3001/api/auth";

export const register = async (
  data: RegisterInput
): Promise<RegisterResponse> => {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if(!res.ok){
    const result = await res.json();
    throw new Error(result.error || "Register failed");
  }
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.error || "Register failed");
  }

  return result;
};

export const login = async (
  data: LoginInput
): Promise<LoginResponse> => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.error || "Login failed");
  }

  return result;
};

export const logout = async (token: string): Promise<void> => {
  const res = await fetch(`${API_URL}/logout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "Logout failed");
  }

  return result;
}

export const getMe = async (token: string): Promise<MeResponse> => {
  const res = await fetch(`${API_URL}/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await res.json();
  
  if (!res.ok) {
    throw new Error(result.error || "Failed to retrieve user information");
  }

  return result;
}
