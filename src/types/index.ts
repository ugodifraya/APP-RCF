export interface User {
  id: number;
  email: string;
  name: string;
  role: "admin" | "coach" | "player";
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}
