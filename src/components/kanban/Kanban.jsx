import { useMemo, useState } from "react";
import { FiAlertCircle, FiLock } from "react-icons/fi";
import KanbanColumn from "./KanbanColumn";
import { KANBAN_COLUMNS } from "../../utils/constant";
import { statusLabel } from "../../features/tickets/service";
import { useTicketStatusAndPriorityUpdate } from "../../features/tickets/hook/useTickets";

const Kanban = ({ tickets = [], isLoading = false, canDrag = false }) => {
  const [draggedTicket, setDraggedTicket] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const { mutate: updateTicketStatus, error: updateError } =
    useTicketStatusAndPriorityUpdate();

  const ticketsByStatus = useMemo(() => {
    const grouped = Object.fromEntries(KANBAN_COLUMNS.map((col) => [col, []]));
    for (const ticket of tickets) {
      if (grouped[ticket.status]) {
        grouped[ticket.status].push(ticket);
      }
    }
    return grouped;
  }, [tickets]);

  const handleDropOnColumn = (targetStatus, droppedTicketId, sourceStatus) => {
    setDragOverColumn(null);
    setDraggedTicket(null);

    const ticketId = droppedTicketId || draggedTicket?._id;
    const currentStatus = sourceStatus || draggedTicket?.status;

    if (!canDrag || !ticketId || currentStatus === targetStatus) {
      return;
    }

    updateTicketStatus({
      ticketId,
      updateData: { status: targetStatus },
    });
  };

  if (isLoading) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-4">
        {KANBAN_COLUMNS.map((col) => (
          <div
            key={col}
            className="min-w-[280px] flex-1 rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-3 space-y-3 animate-pulse"
          >
            <div className="h-5 w-28 bg-slate-200 dark:bg-slate-800 rounded-md" />
            <div className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800" />
            <div className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {!canDrag && (
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
          <FiLock className="w-3.5 h-3.5 shrink-0 text-slate-400" />
          <span>
            Read-only board: only agents and admins can drag tickets between
            stages.
          </span>
        </div>
      )}

      {updateError && (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-xs text-red-700 dark:text-red-300">
          <FiAlertCircle className="w-4 h-4 shrink-0" />
          <span>
            {updateError.message || "Failed to update ticket status."}
          </span>
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto pb-4 items-start">
        {KANBAN_COLUMNS.map((column) => (
          <KanbanColumn
            key={column}
            status={column}
            title={statusLabel[column] || column}
            tickets={ticketsByStatus[column]}
            canDrag={canDrag}
            draggedTicketId={draggedTicket?._id}
            isDragOver={dragOverColumn === column}
            onDragStartTicket={setDraggedTicket}
            onDragEndTicket={() => {
              setDraggedTicket(null);
              setDragOverColumn(null);
            }}
            onDragOverColumn={() => setDragOverColumn(column)}
            onDragLeaveColumn={() =>
              setDragOverColumn((prev) => (prev === column ? null : prev))
            }
            onDropOnColumn={(droppedTicketId, sourceStatus) =>
              handleDropOnColumn(column, droppedTicketId, sourceStatus)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Kanban;
