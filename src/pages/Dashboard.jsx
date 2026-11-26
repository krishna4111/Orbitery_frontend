import DashboardCards from "../features/dashboard/components/DashboardCards";
import DashBoardProgressBarList from "../features/dashboard/components/DashBoardProgressBarList";
import { useDashboardDetails } from "../features/dashboard/hook/useGetDashboard";
import { FiAlertCircle, FiTrendingUp } from "react-icons/fi";

const Dashboard = () => {
  const {
    data: dashboardData,
    isLoading,
    isError,
    error,
  } = useDashboardDetails();

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        {/* Header Skeleton */}
        <div className="space-y-2">
          <div className="h-8 w-48 bg-slate-200 dark:bg-slate-800 rounded-lg" />
          <div className="h-4 w-80 bg-slate-200/70 dark:bg-slate-800/70 rounded-lg" />
        </div>

        {/* Metric Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-28 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5"
            >
              <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded mb-4" />
              <div className="h-8 w-12 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
          ))}
        </div>

        {/* Progress List Skeleton */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-72" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-6 flex items-start gap-4 text-red-700 dark:text-red-300">
        <FiAlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-base font-semibold">Unable to load dashboard</h3>
          <p className="text-sm mt-1 text-red-600 dark:text-red-400">
            {error?.message || "An unexpected error occurred while fetching dashboard statistics."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Dashboard
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
              <FiTrendingUp className="w-3 h-3" /> Live
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Real-time operations, throughput metrics, and workload distribution.
          </p>
        </div>
      </div>

      {/* Metric Stat Cards */}
      <DashboardCards dashboardData={dashboardData || {}} />

      {/* Progress & Distribution Section */}
      <DashBoardProgressBarList dashboardData={dashboardData || {}} />
    </div>
  );
};

export default Dashboard;
