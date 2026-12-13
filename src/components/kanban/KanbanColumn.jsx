import KanbanCard from "./KanbanCard";
import { statusDotColor } from "../../features/tickets/service";

const KanbanColumn = ({
  status,
  title,
  tickets = [],
  canDrag = false,
  draggedTicketId,
  isDragOver = false,
  onDragStartTicket,
  onDragEndTicket,
  onDragOverColumn,
  onDragLeaveColumn,
  onDropOnColumn,
}) => {
  const handleDragOver = (e) => {
    if (!canDrag) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (!isDragOver) {
      onDragOverColumn?.();
    }
  };

  const handleDragLeave = (e) => {
    if (!canDrag) return;
    // Ignore leave events triggered when moving onto child elements inside the column
    if (!e.currentTarget.contains(e.relatedTarget)) {
      onDragLeaveColumn?.();
    }
  };

  const handleDrop = (e) => {
    if (!canDrag) return;
    e.preventDefault();

    let droppedTicketId;
    let sourceStatus;
    try {
      const raw = e.dataTransfer.getData("application/json");
      if (raw) {
        const parsed = JSON.parse(raw);
        droppedTicketId = parsed.ticketId;
        sourceStatus = parsed.sourceStatus;
      }
    } catch {
      // Fallback to parent draggedTicket state if dataTransfer cannot be parsed
    }

    onDropOnColumn?.(droppedTicketId, sourceStatus);
  };

  return (
    <section
      aria-label={`${title} column`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`min-w-[280px] flex-1 flex flex-col rounded-2xl border p-3 transition-colors min-h-[420px] ${
        isDragOver && canDrag
          ? "bg-blue-50/70 dark:bg-blue-950/30 border-blue-400 dark:border-blue-500 ring-2 ring-blue-500/20"
          : "bg-slate-100/80 dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-800"
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between gap-2 px-1 pb-3 mb-2 border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              statusDotColor[status] || "bg-slate-400"
            }`}
          />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 truncate">
            {title}
          </h3>
        </div>
        <span className="inline-flex items-center justify-center min-w-[24px] h-5 px-1.5 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80">
          {tickets.length}
        </span>
      </div>

      {/* Cards Container */}
      <div className="flex-1 space-y-2.5">
        {tickets.length === 0 ? (
          <div
            className={`h-24 rounded-xl border border-dashed flex items-center justify-center text-xs transition-colors ${
              isDragOver && canDrag
                ? "border-blue-400 dark:border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20"
                : "border-slate-300/80 dark:border-slate-700/70 text-slate-400 dark:text-slate-500"
            }`}
          >
            {canDrag ? "Drop tickets here" : "No tickets"}
          </div>
        ) : (
          tickets.map((ticket) => (
            <KanbanCard
              key={ticket._id}
              ticket={ticket}
              canDrag={canDrag}
              isDragging={draggedTicketId === ticket._id}
              onDragStart={() => onDragStartTicket?.(ticket)}
              onDragEnd={() => onDragEndTicket?.()}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default KanbanColumn;
