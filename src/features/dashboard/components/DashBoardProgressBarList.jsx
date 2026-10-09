const DashBoardProgressBarList = ({ dashboardData = {} }) => {
  const {
    backlogTaskCount = 0,
    closedTaskCount = 0,
    inProgressTaskCount = 0,
    reviewTaskCount = 0,
    todoTasksCount = 0,
  } = dashboardData;

  const total =
    backlogTaskCount +
    closedTaskCount +
    inProgressTaskCount +
    reviewTaskCount +
    todoTasksCount;

  const rows = [
    {
      label: "To Do",
      count: todoTasksCount,
      color: "bg-blue-500",
      dot: "bg-blue-500",
      textColor: "text-blue-600 dark:text-blue-400",
    },
    {
      label: "In Progress",
      count: inProgressTaskCount,
      color: "bg-amber-500",
      dot: "bg-amber-500",
      textColor: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Review",
      count: reviewTaskCount,
      color: "bg-purple-500",
      dot: "bg-purple-500",
      textColor: "text-purple-600 dark:text-purple-400",
    },
    {
      label: "Closed",
      count: closedTaskCount,
      color: "bg-emerald-500",
      dot: "bg-emerald-500",
      textColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Backlog",
      count: backlogTaskCount,
      color: "bg-slate-400 dark:bg-slate-500",
      dot: "bg-slate-400 dark:bg-slate-500",
      textColor: "text-slate-600 dark:text-slate-400",
    },
  ];

  const completionRate = total > 0 ? Math.round((closedTaskCount / total) * 100) : 0;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-100 dark:border-slate-800/80">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            Workload Breakdown
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Current stage allocation and overall completion velocity.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {total} Total Tasks
          </span>
          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-900/40">
            {completionRate}% Completed
          </span>
        </div>
      </div>

      {/* Composite Multi-Segment Progress Strip */}
      {total > 0 && (
        <div className="mt-5 mb-6">
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
            {rows.map(({ label, count, color }) => {
              if (count === 0) return null;
              const segmentPct = (count / total) * 100;
              return (
                <div
                  key={label}
                  className={`h-full ${color} transition-all duration-500 first:rounded-l-full last:rounded-r-full`}
                  style={{ width: `${segmentPct}%` }}
                  title={`${label}: ${count} (${Math.round(segmentPct)}%)`}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Individual Breakdown Rows */}
      <div className="flex flex-col gap-4 mt-4">
        {rows.map(({ label, count, color, dot, textColor }) => {
          const percent = total > 0 ? (count / total) * 100 : 0;
          const displayPct = Math.round(percent);

          return (
            <div key={label} className="group">
              <div className="flex justify-between items-center text-xs sm:text-sm mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${dot}`} />
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {label}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {count}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    ({displayPct}%)
                  </span>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${color} rounded-full transition-all duration-500`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DashBoardProgressBarList;
