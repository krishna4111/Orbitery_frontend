import DashboardCards from "../features/dashboard/components/DashboardCards";
import DashBoardProgressBarList from "../features/dashboard/components/DashBoardProgressBarList";
import { useDashboardDetails } from "../features/dashboard/hook/useGetDashboard";

const Dashboard = () => {
  console.log("The dashboard is rendering");
  const {
    data: dashboardData,
    isLoading,
    isError,
    error,
  } = useDashboardDetails();
  console.log("dashboard ===> ", dashboardData);

  if (isLoading) {
    return <p>Loading Dashboard....</p>;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <div className="text-white">
      <DashboardCards dashboardData={dashboardData} />
      <DashBoardProgressBarList dashboardData={dashboardData} />
    </div>
  );
};

export default Dashboard;
