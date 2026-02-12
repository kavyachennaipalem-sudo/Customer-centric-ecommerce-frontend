import { jwtDecode } from "jwt-decode";

export type UserRole = "admin" | "seller" | "customer";

export interface JwtPayload {
  id: number;
  role: UserRole;
  name?: string;
  email?: string;
  exp: number;
  iat: number;
}

export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch {
    return null;
  }
};
