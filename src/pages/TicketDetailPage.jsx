import { Link, useParams } from "react-router-dom";
import TicketChat from "../features/tickets/component/TicketChat";
import TicketView from "../features/tickets/component/TicketView";
import { useGetTicketDetails } from "../features/tickets/hook/useGetTicket";
import { useSelector } from "react-redux";
import { FiArrowLeft, FiAlertCircle } from "react-icons/fi";

const TicketDetailPage = () => {
  const { ticketId } = useParams();

  const {
    data: ticket,
    isLoading,
    isError,
    error,
  } = useGetTicketDetails(ticketId);

  const user = useSelector((state) => state.auth.user);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-48" />
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-96" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-6">
        <Link
          to="/tickets"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Tickets</span>
        </Link>
        <div className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-6 flex items-start gap-3.5 text-red-700 dark:text-red-300">
          <FiAlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-semibold">Unable to load ticket details</h3>
            <p className="text-sm mt-1 text-red-600 dark:text-red-400">
              {error?.message || "This ticket may have been moved, deleted, or you don't have permission to view it."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-6">
      {/* Navigation breadcrumb */}
      <div>
        <Link
          to="/tickets"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Tickets</span>
        </Link>
      </div>

      {/* Main Ticket Info Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs">
        <TicketView ticket={ticket} user={user} />
      </div>

      {/* Real-time Conversation Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs">
        <TicketChat ticketId={ticketId} user={user} />
      </div>
    </div>
  );
};

export default TicketDetailPage;
