import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import SideBar from "../components/SideBar";
import ThemeToggle from "../components/ThemeToggle";
import orbitLogo from "../assets/logo_1.png";

const AppLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-dvh overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Mobile Top Navbar (Visible only on screens < md) */}
      <header className="flex md:hidden items-center justify-between h-14 px-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0 z-30">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open sidebar menu"
          className="p-2 -ml-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <FiMenu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <img
            src={orbitLogo}
            alt="OrbitDesk logo"
            className="w-6 h-6 object-contain"
          />
          <span className="font-bold text-sm text-slate-900 dark:text-white">
            OrbitDesk
          </span>
        </div>

        <ThemeToggle />
      </header>

      {/* Responsive Sidebar (Permanent on md+, off-canvas drawer on mobile) */}
      <SideBar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 overflow-y-auto min-w-0 p-4 sm:p-6 lg:p-8 focus:outline-none">
        <div className="max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
