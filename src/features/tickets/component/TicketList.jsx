import TicketCard from "./TicketCard";

const TicketList = ({ tickets }) => {
  if (!tickets) {
    return null;
  }

  return (
    <div>
      {tickets.map((ticket) => {
        return <TicketCard key={ticket._id} ticket={ticket} />;
      })}
    </div>
  );
};

export default TicketList;
