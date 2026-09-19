import { Outlet } from "react-router-dom";
import SideBar from "../components/Sidebar";

const AppLayout = () => {
  return (
    <div className="flex h-dvh overflow-hidden">
      <SideBar />
      <main className="flex-1 overflow-y-auto bg-white p-6 dark:bg-gray-900">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
