import { useSelector } from "react-redux";
import Select from "react-select";
import { useGetAgents, useGetClients } from "../hook/useGetTicket";
import {
  filterPriorityDropDown,
  filterStatusDropDown,
  usersDropDown,
  getReactSelectStyles,
} from "../service";
import useDebounce from "../../../hooks/useDebaunceValue";
import useTheme from "../../../hooks/useTheme";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";

const TicketFilter = ({ onFilterChange }) => {
  const { isDark } = useTheme();
  const user = useSelector((state) => state.auth?.user);
  const role = user?.role;

  const { data: agents } = useGetAgents();
  const { data: clients } = useGetClients();

  let agentsDropDownData = [{ label: "All Agents", value: "all" }];
  if (agents && agents.length) {
    agentsDropDownData = [...agentsDropDownData, ...usersDropDown(agents)];
  }

  let clientsDropDownData = [{ label: "All Clients", value: "all" }];
  if (clients && clients.length) {
    clientsDropDownData = [...clientsDropDownData, ...usersDropDown(clients)];
  }

  const [search, setSearch] = useState("");
  const debounceSearch = useDebounce(search, 500);

  useEffect(() => {
    onFilterChange({
      search: debounceSearch,
    });
  }, [debounceSearch, onFilterChange]);

  const selectStyles = getReactSelectStyles(isDark);

  return (
    <div className="w-full p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs mb-6">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
      >
        {/* Search Input */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-2">
          <label
            htmlFor="ticket-search"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Search
          </label>
          <div className="relative">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="ticket-search"
              type="text"
              value={search}
              placeholder="Search by title or description..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Priority Filter */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Priority
          </label>
          <Select
            styles={selectStyles}
            options={filterPriorityDropDown}
            defaultValue={filterPriorityDropDown[0]}
            onChange={(option) => {
              onFilterChange({
                priority: option?.value === "all" ? "" : option?.value || "",
              });
            }}
          />
        </div>

        {/* Status Filter */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
            Status
          </label>
          <Select
            styles={selectStyles}
            options={filterStatusDropDown}
            defaultValue={filterStatusDropDown[0]}
            onChange={(option) => {
              onFilterChange({
                status: option?.value === "all" ? "" : option?.value || "",
              });
            }}
          />
        </div>

        {/* Admin only: Assigned Agents & Client Filter */}
        {role === "admin" && (
          <>
            <div className="col-span-1 sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Assigned Agents
              </label>
              <Select
                isMulti
                styles={selectStyles}
                options={agentsDropDownData}
                placeholder="Filter by assigned agents..."
                onChange={(options) => {
                  onFilterChange({
                    assignedTo: options.map((opt) => opt.value).filter((v) => v !== "all") || [],
                  });
                }}
              />
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Client
              </label>
              <Select
                styles={selectStyles}
                options={clientsDropDownData}
                placeholder="Filter by client..."
                onChange={(option) => {
                  onFilterChange({
                    clientId: option?.value === "all" ? "" : option?.value || "",
                  });
                }}
              />
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default TicketFilter;
