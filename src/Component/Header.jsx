// Header.jsx
// This is the top bar shown on every page.
// It displays the current page title, a search box, a notification icon,
// and the admin's profile info.

import { useLocation } from "react-router-dom";
import { FaSearch, FaBell, FaSignOutAlt, FaChevronDown } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";

// Maps each route path to a readable page title.
// When you add new pages later, just add them here.
const pageTitles = {
  "/": "Dashboard",
  "/members": "Members",
  "/membership-plans": "Membership Plans",
  "/attendance": "Attendance",
  "/payments": "Payments",
  "/settings": "Settings",
};

function Header() {
  const location = useLocation();
  const currentTitle = pageTitles[location.pathname] || "Dashboard";
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-[72px] bg-white border-b border-slate-200/80 flex items-center justify-between px-4 sm:px-6 shadow-sm sticky top-0 z-50">
      {/* Page Title */}
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
          {currentTitle}
        </h2>
        <span className="hidden sm:inline-block text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
          {location.pathname === "/" ? "Overview" : "Management"}
        </span>
      </div>

      {/* Right side: Search, Notification, Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search Box - Desktop */}
        <div
          ref={searchRef}
          className="hidden md:flex items-center relative"
        >
          <FaSearch className="absolute left-3.5 text-slate-400 text-sm" />
          <input
            type="text"
            placeholder="Search members, plans..."
            className="w-56 lg:w-72 pl-9 pr-12 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all duration-200"
          />
          <kbd className="absolute right-3 text-[10px] font-semibold text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
            ⌘K
          </kbd>
        </div>

        {/* Search Icon - Mobile */}
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="md:hidden p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all duration-200"
        >
          <FaSearch className="text-lg" />
        </button>

        {/* Mobile Search Dropdown */}
        {isSearchOpen && (
          <div className="absolute top-[72px] left-4 right-4 bg-white rounded-xl shadow-lg border border-slate-200 p-3 z-50 animate-[slideDown_0.2s_ease]">
            <div className="relative">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all duration-200"
                autoFocus
                onBlur={() => setIsSearchOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Notification */}
        <button className="relative p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all duration-200">
          <FaBell className="text-xl" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Admin Profile */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 sm:gap-3 pl-1 pr-2 sm:pr-3 py-1 hover:bg-slate-50 rounded-xl transition-all duration-200"
          >
            <img
              src="https://ui-avatars.com/api/?name=Admin+User&background=3b82f6&color=fff&size=40"
              alt="Admin"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-slate-200"
            />
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-slate-800 leading-tight">
                Admin User
              </p>
              <p className="text-xs text-slate-500 leading-tight">
                Gym Owner
              </p>
            </div>
            <FaChevronDown
              className={`text-xs text-slate-400 transition-transform duration-200 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50 animate-[slideDown_0.2s_ease]">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-800">
                  Admin User
                </p>
                <p className="text-xs text-slate-500">
                  admin@gym.com
                </p>
              </div>
              <button
                onClick={() => {
                  localStorage.removeItem("gym_admin_auth");
                  navigate("/login");
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-150"
              >
                <FaSignOutAlt className="text-sm" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      <style>
        {`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </header>
  );
}

export default Header;