import { useParams } from "react-router-dom";
import TicketChat from "../features/tickets/component/TicketChat";
import TicketView from "../features/tickets/component/TicketView";
import { useGetTicketDetails } from "../features/tickets/hook/useGetTicket";

const TicketDetailPage = () => {
  const { ticketId } = useParams();
  console.log("the id is ", ticketId);

  const {
    data: ticket,
    isLoading,
    isError,
    error,
  } = useGetTicketDetails(ticketId);

  console.log("the ticket detail is ", ticket);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <div className="p-6 mx-auto min-h-screen w-full max-w-6xl">
      <TicketView ticket={ticket} />
      <hr className="border-slate-400 my-6"></hr>
      <TicketChat />
    </div>
  );
};

export default TicketDetailPage;
