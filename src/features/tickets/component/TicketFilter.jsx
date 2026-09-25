import { Label, TextInput } from "flowbite-react";
import { useSelector } from "react-redux";
import Select from "react-select";
import { useGetAgents, useGetClients } from "../hook/useGetTicket";
import {
  filterPriorityDropDown,
  filterStatusDropDown,
  usersDropDown,
} from "../service";
import useDebounce from "../../../hooks/useDebaunceValue";
import { useEffect, useState } from "react";

const TicketFilter = ({ onFilterChange }) => {
  const user = useSelector((state) => state.auth?.user);
  const role = user?.role;

  const { data: agents } = useGetAgents();
  const { data: clients } = useGetClients();

  let agentsDropDownData = [{ label: "All", value: "all" }];

  if (agents && agents.length) {
    const constructAgents = usersDropDown(agents);
    agentsDropDownData = [...agentsDropDownData, ...constructAgents];
  }

  let clientsDropDownData = [{ label: "All", value: "all" }];

  if (clients && clients.length) {
    const constructClients = usersDropDown(clients);
    clientsDropDownData = [...clientsDropDownData, ...constructClients];
  }

  const [search, setSearch] = useState("");

  const debounceSearch = useDebounce(search, 500);

  useEffect(() => {
    onFilterChange({
      search: debounceSearch,
    });
  }, [debounceSearch, onFilterChange]);

  return (
    <div className="w-full p-4 rounded-xl bg-slate-600">
      <form className="grid grid-cols-6 w-full gap-4">
        <div className="col-span-6 md:col-span-2">
          <div className="mb-2 block">
            <Label htmlFor="search">Search</Label>
          </div>
          <TextInput
            id="search"
            type="text"
            placeholder="search Base on Title or Description"
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-2 block">
            <Label htmlFor="priority">Priority</Label>
          </div>
          <Select
            options={filterPriorityDropDown}
            onChange={(option) => {
              onFilterChange({
                priority: option?.value || "",
              });
            }}
          />
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-2 block">
            <Label htmlFor="status">Status</Label>
          </div>
          <Select
            options={filterStatusDropDown}
            onChange={(option) => {
              onFilterChange({
                status: option?.value || "",
              });
            }}
          />
        </div>
        {role === "admin" && (
          <>
            <div className="col-span-6 md:col-span-3">
              <div className="mb-2 block">
                <Label>Assigned Peoples</Label>
              </div>
              {/* TODO: get this from */}
              <Select
                isMulti
                options={agentsDropDownData}
                onChange={(options) => {
                  onFilterChange({
                    assignedTo: options.map((option) => option.value) || [],
                  });
                }}
              />
            </div>
            <div className="col-span-6 md:col-span-3">
              <div className="mb-2 block">
                <Label>Client</Label>
              </div>
              {/* TODO: get this from an API */}
              <Select
                options={clientsDropDownData}
                onChange={(option) => {
                  onFilterChange({
                    clientId: option?.value || "",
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
