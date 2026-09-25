import { formatDistanceToNow } from "date-fns";

const TicketCard = ({ ticket }) => {
  const { title, status, priority, clientId, createdAt } = ticket;
  const username = clientId?.username;

  const statusLabel = {
    backlog: "Backlog",
    todo: "Todo",
    inprogress: "In Progress",
    review: "Review",
    closed: "Closed",
  };

  const priorityBadgeColor = {
    low: "bg-green-400/15 text-green-300",
    medium: "bg-amber-400/15 text-amber-300",
    high: "bg-red-400/15 text-red-300",
  };

  const statusBadgeColor = {
    backlog: "bg-slate-400/15 text-slate-300",
    todo: "bg-blue-400/15 text-blue-300",
    inprogress: "bg-amber-400/15 text-amber-300",
    review: "bg-purple-400/15 text-purple-300",
    closed: "bg-green-400/15 text-green-300",
  };

  return (
    <div className="p-4 m-2 grid grid-cols-6  items-center border-1 rounded-xl bg-transparent text-white hover:cursor-pointer">
      <div className="col-span-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="flex gap-2">
          <p className="text-sm font-semibold">{username}</p>
          <p className="text-sm font-semibold text-green-400">
            {formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
            })}
          </p>
        </div>
      </div>
      <div className="col-span-1">
        <p
          className={`inline-flex px-4 py-2 rounded-full font-semibold text-md capitalize ${priorityBadgeColor[priority]}`}
        >
          {priority}
        </p>
      </div>
      <div className="col-span-1">
        <p
          className={`inline-flex px-4 py-2 rounded-full font-semibold text-md ${statusBadgeColor[status]}`}
        >
          {statusLabel[status]}
        </p>
      </div>
    </div>
  );
};

export default TicketCard;
