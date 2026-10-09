import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import { statusLabel, priorityBadgeColor, statusBadgeColor } from "../service";
import { FiClock, FiUser, FiChevronRight } from "react-icons/fi";

const TicketCard = ({ ticket }) => {
  const navigate = useNavigate();

  const { title, status, priority, clientId, createdAt } = ticket;
  const username = clientId?.username || "Anonymous";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        navigate(`/tickets/${ticket._id}`);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          navigate(`/tickets/${ticket._id}`);
        }
      }}
      className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/30"
    >
      {/* Left: Title & Meta Info */}
      <div className="flex-1 min-w-0">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
          {title}
        </h2>
        <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 font-medium">
            <FiUser className="w-3.5 h-3.5 text-slate-400" />
            <span className="truncate max-w-[150px]">{username}</span>
          </div>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <div className="flex items-center gap-1.5">
            <FiClock className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {formatDistanceToNow(new Date(createdAt), {
                addSuffix: true,
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Badges & Navigation Action */}
      <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800/80">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${priorityBadgeColor[priority] || ""}`}
        >
          {priority}
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadgeColor[status] || ""}`}
        >
          {statusLabel[status] || status}
        </span>
        <FiChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all hidden sm:block ml-1" />
      </div>
    </div>
  );
};

export default TicketCard;
