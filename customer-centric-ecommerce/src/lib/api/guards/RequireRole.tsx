import { Navigate } from "react-router-dom";
import type { UserRole } from "@/lib/auth/jwt";
import { useAuth } from "@/lib/auth/AuthContext";
import type { ReactNode } from "react";

interface Props {
  role: UserRole;
  children: ReactNode;
}

export const RequireRole = ({ role, children }: Props) => {
  const { user } = useAuth();

  if (!user || user.role !== role) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};
