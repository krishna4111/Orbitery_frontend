import { useState } from "react";
import Select from "react-select";
import { formatDistanceToNow } from "date-fns";
import {
  statusBadgeColor,
  priorityBadgeColor,
  statusDropDown,
  priorityDropDown,
  getReactSelectStyles,
} from "../service";
import { useTicketStatusAndPriorityUpdate } from "../hook/useTickets";
import useTheme from "../../../hooks/useTheme";
import { FiUser, FiClock, FiBriefcase } from "react-icons/fi";

const TicketView = ({ ticket = {}, user = {} }) => {
  const { isDark } = useTheme();
  const selectStyles = getReactSelectStyles(isDark);

  const {
    _id: ticketId,
    title,
    description = "",
    clientId,
    assignedTo,
    status,
    priority,
    createdAt,
  } = ticket;

  const [isDescExpand, setIsDescExpand] = useState(false);
  const { mutate: onUpdate } = useTicketStatusAndPriorityUpdate();

  const isClient = user?.role === "client";

  return (
    <div className="space-y-6">
      {/* Header Row: Title & Action Controls */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        {/* Left Side: Client Tag + Title + Description */}
        <div className="flex-1 min-w-0 space-y-3">
          {/* Client tag */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <FiBriefcase className="w-3.5 h-3.5 text-slate-400" />
            <span>{clientId?.username || "Unknown Client"}</span>
          </div>

          {/* Title */}
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 break-words">
            {title}
          </h1>

          {/* Description */}
          <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p className={`whitespace-pre-wrap ${isDescExpand ? "" : "line-clamp-3"}`}>
              {description}
            </p>
            {description.length > 150 && (
              <button
                type="button"
                className="mt-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                onClick={() => setIsDescExpand((prev) => !prev)}
              >
                {isDescExpand ? "Show less" : "Read more"}
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Status & Priority Badges / Controls */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 self-start">
          {isClient ? (
            <>
              <span
                className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold ${statusBadgeColor[status] || ""}`}
              >
                {statusDropDown.find((item) => item.value === status)?.label || status}
              </span>
              <span
                className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold capitalize ${priorityBadgeColor[priority] || ""}`}
              >
                {priorityDropDown.find((item) => item.value === priority)?.label || priority}
              </span>
            </>
          ) : (
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
              {/* Status Select */}
              <div className="w-36">
                <Select
                  styles={selectStyles}
                  options={statusDropDown}
                  value={statusDropDown.find((sd) => sd.value === status)}
                  onChange={(option) => {
                    if (option) {
                      onUpdate({
                        ticketId,
                        updateData: { status: option.value },
                      });
                    }
                  }}
                />
              </div>

              {/* Priority Select */}
              <div className="w-36">
                <Select
                  styles={selectStyles}
                  options={priorityDropDown}
                  value={priorityDropDown.find((pr) => pr.value === priority)}
                  onChange={(option) => {
                    if (option) {
                      onUpdate({
                        ticketId,
                        updateData: { priority: option.value },
                      });
                    }
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Meta Footer: Assigned To & Created Timestamp */}
      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <FiUser className="w-4 h-4 text-slate-400" />
          <span className="font-medium">
            {assignedTo ? `Assigned to ${assignedTo.username}` : "Unassigned"}
          </span>
        </div>
        <span className="text-slate-300 dark:text-slate-700">•</span>
        <div className="flex items-center gap-1.5">
          <FiClock className="w-4 h-4 text-slate-400" />
          <span>
            {createdAt
              ? `Created ${formatDistanceToNow(new Date(createdAt), { addSuffix: true })}`
              : "Recently created"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TicketView;
