import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import { FiLogOut, FiX } from "react-icons/fi";
import {
  VscLayoutSidebarLeftDock,
  VscLayoutSidebarRightDock,
} from "react-icons/vsc";
import orbitLogo from "../assets/logo_1.png";
import { NAV_ITEMS } from "../confic/navigation";
import { useSignOut } from "../features/auth/hooks/useAuth";
import { unauthenticated } from "../features/auth/authSlice";
import ThemeToggle from "./ThemeToggle";

const SideBar = ({ isOpen = false, onClose = () => {} }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const user = useSelector((state) => state.auth?.user);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { mutate: signOutMutate, isPending: isSigningOut } = useSignOut();

  const handleLogout = () => {
    signOutMutate(undefined, {
      onSuccess: () => {
        dispatch(unauthenticated());
        queryClient.clear();
        onClose();
        navigate("/auth/login", { replace: true });
      },
    });
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          onClick={onClose}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onClose();
          }}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs md:hidden transition-opacity"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-200 ease-in-out md:static md:translate-x-0 shrink-0 ${isCollapsed ? "md:w-20" : "md:w-64"
          } ${isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:shadow-none"}`}
      >
        {/* Header / Brand */}
        <div
          className={`flex items-center h-16 border-b border-slate-100 dark:border-slate-800/80 ${isCollapsed
            ? "justify-between px-5 md:justify-center md:px-2"
            : "justify-between px-5"
            }`}
        >
          <Link
            to="/tickets"
            onClick={onClose}
            className={`flex items-center gap-3 group ${isCollapsed ? "md:hidden" : ""
              }`}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center p-1.5 ring-1 ring-blue-500/20 group-hover:ring-blue-500/40 transition shrink-0">
              <img
                src={orbitLogo}
                alt="Orbit Desk logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white leading-none">
                OrbitDesk
              </span>
              <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 tracking-wider uppercase mt-0.5">
                Workspace
              </span>
            </div>
          </Link>

          {/* Desktop collapse / expand button */}
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden md:inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {isCollapsed ? (
              <VscLayoutSidebarRightDock className="w-5 h-5" />
            ) : (
              <VscLayoutSidebarLeftDock className="w-5 h-5" />
            )}
          </button>

          {/* Close button for mobile */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800 md:hidden cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              location.pathname === item.to ||
              (item.to !== "/" && location.pathname.startsWith(item.to));

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                title={isCollapsed ? item.label : undefined}
                aria-label={item.label}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isCollapsed ? "md:justify-center md:px-2" : ""
                  } ${isActive
                    ? "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-semibold shadow-xs border border-blue-100 dark:border-blue-900/50"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/60"
                  }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 transition-colors ${isActive
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                    }`}
                />
                <span className={`truncate ${isCollapsed ? "md:hidden" : ""}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer with User info & Theme toggle */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 space-y-3">
          <div
            className={`flex items-center px-1 ${isCollapsed ? "justify-between md:justify-center" : "justify-between"
              }`}
          >
            <span
              className={`text-xs font-medium text-slate-400 dark:text-slate-500 ${isCollapsed ? "md:hidden" : ""
                }`}
            >
              Theme
            </span>
            <ThemeToggle />
          </div>

          {user && (
            <div
              title={isCollapsed ? user.username || user.email : undefined}
              className={`flex items-center gap-3 p-2 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 ${
                isCollapsed ? "md:flex-col md:justify-center md:gap-2 md:p-1.5" : ""
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                {user.username
                  ? user.username.slice(0, 2).toUpperCase()
                  : (user.email || "U").slice(0, 2).toUpperCase()}
              </div>
              <div
                className={`flex-1 min-w-0 ${isCollapsed ? "md:hidden" : ""}`}
              >
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {user.username || user.email}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 capitalize">
                  {user.role || "Member"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isSigningOut}
                aria-label="Log out"
                title="Log out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-950/40 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
              >
                <FiLogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default SideBar;
