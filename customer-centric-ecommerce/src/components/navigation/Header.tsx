import { useAuth } from "@/lib/auth/AuthContext";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { logout } = useAuth();

  return (
    <div className="flex w-full justify-between items-center">
      <span className="font-semibold">E-Commerce</span>
      <Button variant="outline" onClick={logout}>
        Logout
      </Button>
    </div>
  );
}
