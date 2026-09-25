import { Button } from "flowbite-react";
import { FaPlus } from "react-icons/fa";

const TicketHeader = ({ onAddTicket }) => {
  return (
    <div className="p-4 m-2 flex justify-between items-center text-white">
      <div>
        <h1 className="text-3xl font-bold">Tickets</h1>
        <p>Create and manage your tickets on here</p>
      </div>
      {/* this creation button is only visible to admin and client don't show it to the agent */}
      <div className="flex justify-center items-center">
        <Button
          onClick={onAddTicket}
          className="flex gap-2 hover:cursor-pointer"
        >
          <FaPlus />
          Add Tickets
        </Button>
      </div>
    </div>
  );
};

export default TicketHeader;
