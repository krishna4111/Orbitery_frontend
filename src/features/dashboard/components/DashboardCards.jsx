import {
  FiList,
  FiClock,
  FiEye,
  FiCheckCircle,
  FiInbox,
} from "react-icons/fi";

const DashboardCards = ({ dashboardData = {} }) => {
  const {
    backlogTaskCount = 0,
    closedTaskCount = 0,
    inProgressTaskCount = 0,
    reviewTaskCount = 0,
    todoTasksCount = 0,
  } = dashboardData;

  const cardItems = [
    {
      id: "todo",
      label: "To Do",
      count: todoTasksCount,
      icon: FiList,
      accentText: "text-blue-600 dark:text-blue-400",
      accentBg: "bg-blue-50 dark:bg-blue-950/60",
      accentBorder: "group-hover:border-blue-300 dark:group-hover:border-blue-800",
      dot: "bg-blue-500",
      caption: "Ready for work",
    },
    {
      id: "inprogress",
      label: "In Progress",
      count: inProgressTaskCount,
      icon: FiClock,
      accentText: "text-amber-600 dark:text-amber-400",
      accentBg: "bg-amber-50 dark:bg-amber-950/60",
      accentBorder: "group-hover:border-amber-300 dark:group-hover:border-amber-800",
      dot: "bg-amber-500",
      caption: "Currently active",
    },
    {
      id: "review",
      label: "Review",
      count: reviewTaskCount,
      icon: FiEye,
      accentText: "text-purple-600 dark:text-purple-400",
      accentBg: "bg-purple-50 dark:bg-purple-950/60",
      accentBorder: "group-hover:border-purple-300 dark:group-hover:border-purple-800",
      dot: "bg-purple-500",
      caption: "Pending approval",
    },
    {
      id: "closed",
      label: "Closed",
      count: closedTaskCount,
      icon: FiCheckCircle,
      accentText: "text-emerald-600 dark:text-emerald-400",
      accentBg: "bg-emerald-50 dark:bg-emerald-950/60",
      accentBorder: "group-hover:border-emerald-300 dark:group-hover:border-emerald-800",
      dot: "bg-emerald-500",
      caption: "Completed",
    },
    {
      id: "backlog",
      label: "Backlog",
      count: backlogTaskCount,
      icon: FiInbox,
      accentText: "text-slate-600 dark:text-slate-400",
      accentBg: "bg-slate-100 dark:bg-slate-800/60",
      accentBorder: "group-hover:border-slate-300 dark:group-hover:border-slate-700",
      dot: "bg-slate-400",
      caption: "Future scope",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
      {cardItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 ${item.accentBorder}`}
          >
            {/* Top row: Label & Icon */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className={`w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                  {item.label}
                </span>
              </div>
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${item.accentBg} ${item.accentText}`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Middle: Count */}
            <div className="mt-3 mb-1">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                {item.count}
              </span>
            </div>

            {/* Bottom caption */}
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {item.caption}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardCards;
