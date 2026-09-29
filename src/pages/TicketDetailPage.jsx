import { useParams } from "react-router-dom";
import TicketChat from "../features/tickets/component/TicketChat";
import TicketView from "../features/tickets/component/TicketView";
import { useGetTicketDetails } from "../features/tickets/hook/useGetTicket";
import { useSelector } from "react-redux";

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
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <div className="p-6 mx-auto h-screen w-full max-w-6xl overflow-hidden">
      <div className="shrink-0">
        <TicketView ticket={ticket} user={user} />
      </div>
      <hr className="border-slate-400 my-6"></hr>
      <TicketChat ticketId={ticketId} user={user} />
    </div>
  );
};

export default TicketDetailPage;
