// Sidebar.jsx
// This is the left navigation menu. It shows on every page.
// We use NavLink instead of Link because NavLink lets us highlight
// the currently active page automatically.

import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaMoneyCheckAlt,
  FaCalendarCheck,
  FaWallet,
  FaSignOutAlt,
  FaUserTie,
  FaDumbbell,
  FaRunning,
  FaCog,
} from "react-icons/fa";

const menuItems = [
  { name: "Dashboard", path: "/", icon: <FaHome />, section: "main" },
  { name: "Members", path: "/members", icon: <FaUsers />, section: "management" },
  { name: "Membership Plans", path: "/membership-plans", icon: <FaMoneyCheckAlt />, section: "management" },
  { name: "Trainers", path: "/trainers", icon: <FaUserTie />, section: "management" },
  { name: "Classes", path: "/classes", icon: <FaDumbbell />, section: "management" },
  { name: "Attendance", path: "/attendance", icon: <FaCalendarCheck />, section: "management" },
  { name: "Payments", path: "/payments", icon: <FaWallet />, section: "management" },
  { name: "Settings", path: "/settings", icon: <FaCog />, section: "management" },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("gym_admin_auth");
    navigate("/login");
  };

  return (
    <aside className="w-[260px] min-h-screen bg-white border-r border-slate-200/80 flex flex-col shadow-sm sticky top-0">
      {/* Logo / Gym Name */}
      <div className="h-[72px] flex items-center gap-3 px-6 border-b border-slate-200/80">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/25">
          <FaRunning className="text-white text-xl" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-slate-800 leading-tight tracking-tight">
            GymAdmin
          </h1>
          <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
            Management System
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-6 overflow-y-auto">
        {/* MAIN Section */}
        <div className="mb-6">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Main
          </p>
          {menuItems
            .filter((item) => item.section === "main")
            .map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                <span className="text-lg flex-shrink-0">{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
        </div>

        {/* MANAGEMENT Section */}
        <div>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Management
          </p>
          {menuItems
            .filter((item) => item.section === "management")
            .map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                <span className="text-lg flex-shrink-0">{item.icon}</span>
                {item.name}
              </NavLink>
            ))}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="px-3 py-4 border-t border-slate-200/80">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <FaSignOutAlt className="text-lg flex-shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;