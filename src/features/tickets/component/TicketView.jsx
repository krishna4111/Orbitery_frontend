import { FaBuilding } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { IoTime } from "react-icons/io5";

import Select from "react-select";
import {
  statusBadgeColor,
  priorityBadgeColor,
  statusDropDown,
  priorityDropDown,
} from "../service";
import { formatDistanceToNow } from "date-fns";
import { useTicketStatusAndPriorityUpdate } from "../hook/useTickets";
import { useSelector } from "react-redux";
import { useState } from "react";

const TicketView = ({ ticket }) => {
  const {
    _id: ticketId,
    title,
    description,
    clientId,
    assignedTo,
    status,
    priority,
    createdAt,
  } = ticket;

  const [isDescExpand, setIsDescExpand] = useState();

  const { mutate: onUpdate } = useTicketStatusAndPriorityUpdate();

  const user = useSelector((state) => state.auth.user);

  return (
    <div className="text-white">
      <div className="grid grid-cols-6 mb-6 items-center">
        <div className="col-span-4 flex flex-col gap-4">
          <div className="flex gap-2 items-center text-slate-400 ">
            <FaBuilding />
            <span className="text-s font-bold">{clientId.username}</span>
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold">{title}</h1>
            <div>
              <p className={`${isDescExpand ? "" : "line-clamp-2"}`}>
                {description}
              </p>
              {description.length > 150 && (
                <button
                  type="button"
                  className="mt-1 text-sm font-medium text-blue-400 hover:text-blue-300"
                  onClick={() => {
                    setIsDescExpand((prev) => {
                      return !prev;
                    });
                  }}
                >
                  {isDescExpand ? "less" : "more"}
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="col-span-2 flex justify-between gap-2 text-slate-900 font-semibold">
          {user.role === "client" ? (
            <>
              <span
                className={`inline-flex rounded-full px-4 py-2 font-semibold ${statusBadgeColor[status]}`}
              >
                {statusDropDown.find((item) => item.value === status)?.label}
              </span>

              <span
                className={`inline-flex rounded-full px-4 py-2 font-semibold ${priorityBadgeColor[priority]}`}
              >
                {
                  priorityDropDown.find((item) => item.value === priority)
                    ?.label
                }
              </span>
            </>
          ) : (
            <>
              <Select
                options={statusDropDown}
                value={statusDropDown.find((sd) => sd.value === status)}
                className={`${statusBadgeColor[status]}`}
                onChange={(option) => {
                  return onUpdate({
                    ticketId,
                    updateData: { status: option.value },
                  });
                }}
              />
              <Select
                options={priorityDropDown}
                value={priorityDropDown.find((pr) => pr.value === priority)}
                className={`${priorityBadgeColor[priority]}`}
                onChange={(option) => {
                  return onUpdate({
                    ticketId,
                    updateData: { priority: option.value },
                  });
                }}
              />
            </>
          )}

          {/* <Button>Status</Button>
          <Button>Priority</Button> */}
        </div>
      </div>
      <div className="flex gap-6">
        <div className="flex items-center gap-4">
          <FaUser />
          <span>
            {assignedTo ? `Assigned to ${assignedTo.username}` : "Unassigned"}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <IoTime />
          <span>
            {formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TicketView;
