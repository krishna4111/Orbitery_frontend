import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import { statusLabel, priorityBadgeColor, statusBadgeColor } from "../service";

const TicketCard = ({ ticket }) => {
  const navigate = useNavigate();

  const { title, status, priority, clientId, createdAt } = ticket;
  const username = clientId?.username;

  return (
    <div
      className="p-4 m-2 grid grid-cols-6  items-center border-1 rounded-xl bg-transparent text-white hover:cursor-pointer"
      onClick={() => {
        navigate(`/tickets/${ticket._id}`);
      }}
    >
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
