import TicketHeader from "../features/tickets/component/TicketHeader";
import TicketFilter from "../features/tickets/component/TicketFilter";
import TicketList from "../features/tickets/component/TicketList";
import { useCallback, useState } from "react";
import { useGetTickets } from "../features/tickets/hook/useGetTicket";
import { useSelector } from "react-redux";
import TicketCreationForm from "../features/tickets/component/TicketCreationModalForm";
import { useCreateTicket } from "../features/tickets/hook/useTickets";
import Pagination from "../components/Pagination";
import Kanban from "../components/kanban/Kanban";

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

  const onNextPageChange = () => {
    setPage(page + 1);
  };

  const onPreviousPageChange = () => {
    setPage(page - 1);
  };

  const handleFilterChange = useCallback((changeFilter) => {
    setPage(1);

    setFilters((prev) => {
      return {
        ...prev,
        ...changeFilter,
      };
    });
  }, []);

  //TODO: keep both views list and kanban , most preferable is kanban

  return (
    <div className="space-y-6">
      <TicketHeader onAddTicket={onAddTicket} />
      <TicketFilter onFilterChange={handleFilterChange} />
      {isOpenModal && (
        <TicketCreationForm
          user={user}
          onSubmitForm={handleCreateTicket}
          isOpenModal={isOpenModal}
          closeModal={closeModal}
        />
      )}
      <TicketList tickets={tickets} />
      {pagination && (
        <Pagination
          pagination={pagination}
          onNextPageChange={onNextPageChange}
          onPrevPageChange={onPreviousPageChange}
        />
      )}

      <Kanban />
    </div>
  );
};

export default TicketsPage;
