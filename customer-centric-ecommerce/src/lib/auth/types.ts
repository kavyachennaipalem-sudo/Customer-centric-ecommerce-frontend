export type Role = "admin" | "seller" | "customer";

export interface JwtPayload {
  id: number;
  role: Role;
  name?: string;
  email?: string;
  exp: number;
}
