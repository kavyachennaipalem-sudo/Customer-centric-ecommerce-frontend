import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth/AuthContext";
import type { ReactNode } from "react";

export const RequireAuth = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};
