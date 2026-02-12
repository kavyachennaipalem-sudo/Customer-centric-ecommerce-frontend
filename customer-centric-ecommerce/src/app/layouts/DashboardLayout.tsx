import { Outlet, Link, useNavigate } from "react-router-dom"
import { useAuth } from "@/lib/auth/AuthContext"
import { MENU_CONFIG } from "@/config/menu.config"

export default function DashboardLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  if (!user) return null

  const role = user.role.toUpperCase() as keyof typeof MENU_CONFIG
  const menuItems = MENU_CONFIG[role] || []

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <div className="flex min-h-screen bg-background">

      <aside className="w-64 border-r p-6 space-y-6">
        <h2 className="text-2xl font-bold">
          {role} Panel
        </h2>

        <nav className="flex flex-col gap-3 text-sm">
          {menuItems.map((item: any) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="text-left text-red-500"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}
