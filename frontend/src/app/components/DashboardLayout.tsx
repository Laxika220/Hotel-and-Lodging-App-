import { Outlet, NavLink, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Calendar,
  DoorOpen,
  UtensilsCrossed,
  ChefHat,
  Package,
  Users,
  MessageSquare,
  TrendingUp,
  Gift,
  Sparkles,
  LogOut,
  Hotel,
} from "lucide-react";

export function DashboardLayout() {
  const navigate = useNavigate();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: Calendar, label: "Bookings", path: "/bookings" },
    { icon: DoorOpen, label: "Rooms", path: "/rooms" },
    { icon: UtensilsCrossed, label: "Restaurant", path: "/restaurant" },
    { icon: ChefHat, label: "Kitchen", path: "/kitchen" },
    { icon: Package, label: "Inventory", path: "/inventory" },
    { icon: Users, label: "Staff", path: "/staff" },
    { icon: MessageSquare, label: "Feedback", path: "/feedback" },
    { icon: TrendingUp, label: "Analytics", path: "/analytics" },
    { icon: Gift, label: "Loyalty", path: "/loyalty" },
    { icon: Sparkles, label: "Smart Features", path: "/smart-features" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
              <Hotel className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl">StaySync</h1>
              <p className="text-xs text-slate-400">Luxury Management</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-500/50"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center font-semibold">
              AM
            </div>
            <div className="flex-1">
              <p className="font-medium">Admin Manager</p>
              <p className="text-xs text-slate-400">admin@staysync.com</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
