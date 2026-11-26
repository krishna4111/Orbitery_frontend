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
    <div className="space-y-6">
      <TeamHeader />
      <TeamInviteForm />
      <TeamFilter onFilterChange={handleFilterChange} />

      {isLoading && (
        <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading team members...
        </div>
      )}
      {isError && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 text-sm">
          {error?.message || "Failed to load team members."}
        </div>
      )}
      {invitedUsers && <TeamList invitedUsers={invitedUsers.data} />}

      {invitedUsers.pagination?.totalPages > 1 && (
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
