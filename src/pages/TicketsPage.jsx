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
  const [viewMode, setViewMode] = useState("kanban");

  const [isOpenModal, setIsOpenModal] = useState(false);

  const user = useSelector((state) => state.auth.user);

  const closeModal = () => {
    setIsOpenModal(false);
  };

  const onAddTicket = () => {
    setIsOpenModal(true);
  };

  const { data: ticketsData, isLoading } = useGetTickets({
    ...filters,
    page: viewMode === "kanban" ? 1 : page,
    limit: viewMode === "kanban" ? 100 : 10,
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

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <TicketHeader
        onAddTicket={onAddTicket}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
      />
      <TicketFilter onFilterChange={handleFilterChange} />
      {isOpenModal && (
        <TicketCreationForm
          user={user}
          onSubmitForm={handleCreateTicket}
          isOpenModal={isOpenModal}
          closeModal={closeModal}
        />
      )}
      {viewMode === "kanban" ? (
        <Kanban
          tickets={tickets || []}
          isLoading={isLoading}
          canDrag={user?.role !== "client"}
        />
      ) : (
        <>
          <TicketList tickets={tickets} />
          {pagination && (
            <Pagination
              pagination={pagination}
              onNextPageChange={onNextPageChange}
              onPrevPageChange={onPreviousPageChange}
            />
          )}
        </>
      )}
    </div>
  );
};

export default TicketsPage;
