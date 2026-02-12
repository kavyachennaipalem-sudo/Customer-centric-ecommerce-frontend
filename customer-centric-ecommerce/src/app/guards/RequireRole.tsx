import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth/AuthContext";
import type { Role } from "@/lib/auth/types";
import type { ReactNode } from "react";

export function RequireRole({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const { user } = useAuth();
  return user?.role === role ? children : <Navigate to="/unauthorized" replace />;
}
