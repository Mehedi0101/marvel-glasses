import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Settings,
  LogOut,
} from "lucide-react";

const DashboardNav = () => {
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
     ${
       isActive
         ? "bg-white text-primary-dark"
         : "text-white/90 hover:bg-white/10"
     }`;

  return (
    <div className="h-full flex flex-col bg-primary-dark p-4">
      {/* ---------- Logo ---------- */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-white">
          Glassify
        </h1>
      </div>

      {/* ---------- Divider ---------- */}
      <hr className="border-white/20 mb-4" />

      {/* ---------- Main Navigation ---------- */}
      <nav className="flex-1 space-y-1">
        <NavLink to="/dashboard/overview" className={navLinkClass}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/dashboard/my-orders" className={navLinkClass}>
          <ShoppingBag size={18} />
          <span>My Orders</span>
        </NavLink>

        <NavLink to="/dashboard/settings" className={navLinkClass}>
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>
      </nav>

      {/* ---------- Logout Section ---------- */}
      <div className="mt-6">
        <button
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg
                     text-sm font-medium text-white bg-black/20
                     hover:bg-black/30 transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardNav;
