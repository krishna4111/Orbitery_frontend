import { FiColumns, FiList, FiPlus } from "react-icons/fi";

const TicketHeader = ({
  onAddTicket,
  viewMode = "kanban",
  onViewModeChange = () => {},
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Tickets
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Create, track, and prioritize client service requests and tasks.
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* View Mode Switcher */}
        <div
          role="group"
          aria-label="Ticket view mode"
          className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60"
        >
          <button
            type="button"
            onClick={() => onViewModeChange("kanban")}
            aria-pressed={viewMode === "kanban"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "kanban"
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <FiColumns className="w-3.5 h-3.5" />
            <span>Kanban</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            aria-pressed={viewMode === "list"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "list"
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <FiList className="w-3.5 h-3.5" />
            <span>List</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onAddTicket}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-xs hover:shadow-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          <FiPlus className="w-4 h-4" />
          <span>New Ticket</span>
        </button>
      </div>
    </div>
  );
};

export default TicketHeader;
