//Portlify/client/src/features/dashboard/components/Sidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Palette,
  Settings,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "My Resume", path: "/resume", icon: FileText },
 { name: "My Portfolios", path: "/dashboard/portfolios", icon: BriefcaseBusiness },
  { name: "Templates", path: "/templates", icon: Palette },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="w-64 shrink-0 border-r border-portlify-border bg-white p-5">
      <div className="mb-8 px-3">
        <h2 className="text-2xl font-bold text-portlify-text">
          Port<span className="text-portlify-aqua">lify</span>
        </h2>
      </div>

      <nav className="space-y-2">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-portlify-cyan text-portlify-text"
                  : "text-portlify-muted hover:bg-portlify-cyan"
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
