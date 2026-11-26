import { FiPlus } from "react-icons/fi";

const TicketHeader = ({ onAddTicket }) => {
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

      <div className="flex items-center">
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
