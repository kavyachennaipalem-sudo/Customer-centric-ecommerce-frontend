import type { NavItem } from "./types";
import { NavLink } from "react-router-dom";

export default function Sidebar({ items }: { items: NavItem[] }) {
  return (
    <nav className="p-4 space-y-2">
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `block px-3 py-2 rounded ${
              isActive ? "bg-muted font-medium" : "hover:bg-muted"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
