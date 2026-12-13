import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import { FiClock, FiUser } from "react-icons/fi";
import { priorityBadgeColor } from "../../features/tickets/service";

const KanbanCard = ({
  ticket,
  canDrag = false,
  isDragging = false,
  onDragStart,
  onDragEnd,
}) => {
  const navigate = useNavigate();

  if (!ticket) return null;

  const { _id, title, description, priority, status, clientId, assignedTo, createdAt } =
    ticket;

  const clientName = clientId?.username || "Anonymous";
  const agentName = assignedTo?.username || "Unassigned";
  const agentInitials = assignedTo?.username
    ? assignedTo.username.slice(0, 2).toUpperCase()
    : "--";

  const handleDragStart = (e) => {
    if (!canDrag) return;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({ ticketId: _id, sourceStatus: status }),
    );
    onDragStart?.();
  };

  const handleOpenTicket = () => {
    navigate(`/tickets/${_id}`);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      draggable={canDrag}
      onDragStart={handleDragStart}
      onDragEnd={() => onDragEnd?.()}
      onClick={handleOpenTicket}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenTicket();
        }
      }}
      className={`group rounded-xl bg-white dark:bg-slate-900 border p-3.5 shadow-xs transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
        canDrag
          ? "cursor-grab active:cursor-grabbing"
          : "cursor-pointer"
      } ${
        isDragging
          ? "opacity-50 scale-[0.98] border-blue-400 dark:border-blue-500 shadow-md"
          : "border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md"
      }`}
    >
      {/* Top Row: Priority & Timestamp */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
            priorityBadgeColor[priority] || ""
          }`}
        >
          {priority}
        </span>

        {createdAt && (
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
            <FiClock className="w-3 h-3 shrink-0" />
            <span>
              {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
            </span>
          </span>
        )}
      </div>

      {/* Title & Description */}
      <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
        {title}
      </h4>

      {description && (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {description}
        </p>
      )}

      {/* Footer: Client & Assigned Agent */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5 min-w-0">
          <FiUser className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">{clientName}</span>
        </div>

        <div
          className="flex items-center gap-1.5 min-w-0 shrink-0"
          title={`Assigned to: ${agentName}`}
        >
          <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-[10px] flex items-center justify-center border border-slate-200 dark:border-slate-700">
            {agentInitials}
          </span>
          <span className="truncate max-w-[90px]">{agentName}</span>
        </div>
      </div>
    </article>
  );
};

export default KanbanCard;
