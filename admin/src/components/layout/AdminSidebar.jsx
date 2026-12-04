import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Layers,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

import { removeToken } from "../../utils/auth";

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Templates",
    path: "/dashboard/templates",
    icon: Layers,
  },
  {
    name: "Users",
    path: "/dashboard/users",
    icon: Users,
  },
];

function AdminSidebar() {
  const handleLogout = () => {
    removeToken();
    window.location.href = "/login";
  };

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-6 py-6">
        <h1 className="text-2xl font-bold text-teal-700">
          Portlify
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Administration Panel
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;