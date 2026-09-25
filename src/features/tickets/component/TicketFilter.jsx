import { Label, TextInput } from "flowbite-react";
import { useSelector } from "react-redux";
import Select from "react-select";
import { useGetAgents, useGetClients } from "../hook/useGetTicket";
import { priorityDropDown, statusDropDown, usersDropDown } from "../service";

const TicketFilter = () => {
  const { user } = useSelector((state) => state.auth);
  const { role } = user;

  const { data: agents } = useGetAgents();
  const { data: clients } = useGetClients();

  let agentsDropDownData = [];

  if (agents && agents.length) {
    agentsDropDownData = usersDropDown(agents);
  }

  let clientsDropDownData = [];

  if (clients && clients.length) {
    clientsDropDownData = usersDropDown(clients);
  }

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
          />
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-2 block">
            <Label htmlFor="priority">Priority</Label>
          </div>
          <Select options={priorityDropDown} />
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-2 block">
            <Label htmlFor="status">Status</Label>
          </div>
          <Select options={statusDropDown} />
        </div>
        {role === "admin" && (
          <>
            <div className="col-span-6 md:col-span-3">
              <div className="mb-2 block">
                <Label>Assigned Peoples</Label>
              </div>
              {/* TODO: get this from */}
              <Select isMulti options={agentsDropDownData} />
            </div>
            <div className="col-span-6 md:col-span-3">
              <div className="mb-2 block">
                <Label>Client</Label>
              </div>
              {/* TODO: get this from an API */}
              <Select options={clientsDropDownData} />
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default TicketFilter;
