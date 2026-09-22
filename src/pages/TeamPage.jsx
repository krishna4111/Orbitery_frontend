import { useCallback, useState } from "react";
import TeamFilter from "../features/team/components/TeamFilter";
import TeamHeader from "../features/team/components/TeamHeader";
import TeamInviteForm from "../features/team/components/TeamInviteForm";
import TeamList from "../features/team/components/TeamList";
import { useGetInvitedUsers } from "../features/team/hooks/useGetTeams";
import Pagination from "../components/Pagination";

const TeamPage = () => {
  const [filters, setFilters] = useState({
    status: "",
    role: "",
    search: "",
  });
  const [page, setPage] = useState(1);

  const {
    data: invitedUsers,
    isLoading,
    isError,
    error,
  } = useGetInvitedUsers({
    ...filters,
    page,
    limit: 10,
  });

  const handleFilterChange = useCallback((changes) => {
    setPage(1);

    setFilters((prev) => {
      return {
        ...prev,
        ...changes,
      };
    });
  }, []);

  const nextPage = () => {
    setPage(page + 1);
  };

  const prevPage = () => {
    setPage(page - 1);
  };

  if (!invitedUsers) {
    return null;
  }

  return (
    <div className="w-full">
      <TeamHeader />
      <TeamInviteForm />
      <TeamFilter onFilterChange={handleFilterChange} />

      {isLoading && <p>Loading...</p>}
      {isError && <p>{error.message}</p>}
      {invitedUsers && <TeamList invitedUsers={invitedUsers.data} />}
      {/* pagination lies here */}
      {invitedUsers.pagination.totalPages > 1 && (
        <Pagination
          pagination={invitedUsers.pagination}
          onNextPageChange={nextPage}
          onPrevPageChange={prevPage}
        />
      )}
    </div>
  );
};

export default TeamPage;
