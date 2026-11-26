import { Modal, ModalBody } from "flowbite-react";
import Select from "react-select";
import {
  statusDropDown,
  priorityDropDown,
  usersDropDown,
  getReactSelectStyles,
} from "../service";
import { useGetAgents, useGetClients } from "../hook/useGetTicket";
import { Controller, useForm } from "react-hook-form";
import { createTicketSchema } from "../schema/ticket.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import useTheme from "../../../hooks/useTheme";
import { FiX } from "react-icons/fi";

const TicketCreationForm = ({
  onSubmitForm,
  user,
  isOpenModal,
  closeModal,
}) => {
  const { isDark } = useTheme();
  const selectStyles = getReactSelectStyles(isDark);

  const {
    register,
    control,
    formState: { isSubmitting, errors },
    handleSubmit,
  } = useForm({
    resolver: zodResolver(createTicketSchema),
  });

  const { data: agents } = useGetAgents();
  const { data: clients } = useGetClients();

  const agentsDropDown = agents ? usersDropDown(agents) : [];
  const clientsDropDown = clients ? usersDropDown(clients) : [];

  const { role } = user || {};

  const handleFormSubmit = (data) => {
    onSubmitForm(data);
  };

  return (
    <Modal show={isOpenModal} onClose={closeModal} popup size="lg">
      <ModalBody className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="space-y-5">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Create New Ticket
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Provide details to file a request with the team.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Title field */}
            <div>
              <label
                htmlFor="title"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Ticket Title
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g. Broken checkout button on billing page"
                {...register("title")}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description field */}
            <div>
              <label
                htmlFor="description"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Description
              </label>
              <textarea
                id="description"
                rows={3}
                placeholder="Detailed explanation of the issue or feature request..."
                {...register("description")}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Assigned to (Non-client) */}
            {role !== "client" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Assigned Agent
                </label>
                <Controller
                  name="assignedTo"
                  control={control}
                  render={({ field }) => (
                    <Select
                      styles={selectStyles}
                      options={agentsDropDown}
                      placeholder="Select an agent..."
                      value={
                        agentsDropDown.find(
                          (option) => option.value === field.value,
                        ) || null
                      }
                      onChange={(option) => field.onChange(option?.value || "")}
                    />
                  )}
                />
                {errors.assignedTo && (
                  <p className="mt-1 text-xs text-red-500 font-medium">
                    {errors.assignedTo.message}
                  </p>
                )}
              </div>
            )}

            {/* Client ID (Non-client) */}
            {role !== "client" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Client
                </label>
                <Controller
                  name="clientId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      styles={selectStyles}
                      placeholder="Select a client..."
                      value={
                        clientsDropDown.find(
                          (option) => option.value === field.value,
                        ) || null
                      }
                      onChange={(option) => field.onChange(option?.value || "")}
                      options={clientsDropDown}
                    />
                  )}
                />
                {errors.clientId && (
                  <p className="mt-1 text-xs text-red-500 font-medium">
                    {errors.clientId.message}
                  </p>
                )}
              </div>
            )}

            {/* Status (Non-client) */}
            {role !== "client" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Initial Status
                </label>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select
                      styles={selectStyles}
                      placeholder="Select status..."
                      value={
                        statusDropDown.find(
                          (option) => option.value === field.value,
                        ) || null
                      }
                      onChange={(option) => field.onChange(option?.value || "")}
                      options={statusDropDown}
                    />
                  )}
                />
                {errors.status && (
                  <p className="mt-1 text-xs text-red-500 font-medium">
                    {errors.status.message}
                  </p>
                )}
              </div>
            )}

            {/* Priority */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Priority
              </label>
              <Controller
                name="priority"
                control={control}
                render={({ field }) => (
                  <Select
                    styles={selectStyles}
                    options={priorityDropDown}
                    placeholder="Select priority..."
                    value={
                      priorityDropDown.find(
                        (option) => option.value === field.value,
                      ) || null
                    }
                    onChange={(option) => field.onChange(option?.value || "")}
                  />
                )}
              />
              {errors.priority && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.priority.message}
                </p>
              )}
            </div>

            {/* Submit button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-xl font-medium text-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {isSubmitting ? "Creating ticket..." : "Create Ticket"}
              </button>
            </div>
          </div>
        </form>
      </ModalBody>
    </Modal>
  );
};

export default TicketCreationForm;
