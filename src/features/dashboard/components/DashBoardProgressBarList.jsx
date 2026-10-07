const DashBoardProgressBarList = ({ dashboardData }) => {
  const {
    backlogTaskCount,
    closedTaskCount,
    inProgressTaskCount,
    reviewTaskCount,
    todoTasksCount,
  } = dashboardData;

  const total =
    backlogTaskCount +
    closedTaskCount +
    inProgressTaskCount +
    reviewTaskCount +
    todoTasksCount;

  const rows = [
    { label: "TODO", count: todoTasksCount },
    { label: "REVIEW", count: reviewTaskCount },
    { label: "IN PROGRESS", count: inProgressTaskCount },
    { label: "BACKLOG", count: backlogTaskCount },
    { label: "CLOSED", count: closedTaskCount },
  ];

  return (
    <div className="flex flex-col gap-3 mt-6">
      {rows.map(({ label, count }) => {
        const percent = total > 0 ? (count / total) * 100 : 0;
        return (
          <div key={label}>
            <div className="flex justify-between text-sm text-slate-300 mb-1">
              <span>{label}</span>
              <span>{count}</span>
            </div>
            <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashBoardProgressBarList;
