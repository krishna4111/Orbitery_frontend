import TicketHeader from "../features/tickets/component/TicketHeader";
import TicketFilter from "../features/tickets/component/TicketFilter";
import TicketList from "../features/tickets/component/TicketList";
import { useState } from "react";
import { useGetTickets } from "../features/tickets/hook/useGetTicket";
import { useSelector } from "react-redux";
import TicketCreationForm from "../features/tickets/component/TicketCreationModalForm";
import { useCreateTicket } from "../features/tickets/hook/useTickets";

const TicketsPage = () => {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    assignedTo: [], //only for admin
    clientId: "", //only for admin
  });
  const [page, setPage] = useState(1);

  const [isOpenModal, setIsOpenModal] = useState(false);

  const user = useSelector((state) => state.auth.user);

  const closeModal = () => {
    setIsOpenModal(false);
  };

  const onAddTicket = () => {
    setIsOpenModal(true);
  };

  const { data: ticketsData } = useGetTickets({
    ...filters,
    page,
    limit: 10,
  });

  const tickets = ticketsData?.data;
  const pagination = ticketsData?.pagination;

  const { mutate: createTicket } = useCreateTicket();

  const handleCreateTicket = (createTicketData) => {
    createTicket(createTicketData, {
      onSuccess: () => {
        setIsOpenModal(false);
      },
    });
  };

  return (
    <div>
      <TicketHeader onAddTicket={onAddTicket} />
      <TicketFilter />
      {isOpenModal && (
        <TicketCreationForm
          user={user}
          onSubmitForm={handleCreateTicket}
          isOpenModal={isOpenModal}
          closeModal={closeModal}
        />
      )}
      <TicketList tickets={tickets} />
    </div>
  );
};

export default TicketsPage;
