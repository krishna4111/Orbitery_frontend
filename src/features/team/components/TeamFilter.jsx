import { Select, TextInput } from "flowbite-react";
import { useEffect, useState } from "react";
import useDebounce from "../../../hooks/useDebaunceValue";

const TeamFilter = ({ onFilterChange }) => {
  const [search, setSearch] = useState("");

  const debounceSearch = useDebounce(search, 500);

  useEffect(() => {
    onFilterChange({
      search: debounceSearch,
    });
  }, [debounceSearch, onFilterChange]);

  return (
    <div className="flex gap-4 mt-6">
      <TextInput
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1"
      />
      <Select
        className="w-40"
        onChange={(e) => onFilterChange({ role: e.target.value })}
      >
        <option value="">All roles</option>
        <option value="admin">Admin</option>
        <option value="agent">Agent</option>
        <option value="client">Client</option>
      </Select>
      <Select
        className="w-40"
        onChange={(e) => onFilterChange({ status: e.target.value })}
      >
        <option value="">All status</option>
        <option value="accepted">Active</option>
        <option value="pending">Pending</option>
      </Select>
    </div>
  );
};

export default TeamFilter;
