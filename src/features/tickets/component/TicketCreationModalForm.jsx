import {
  Button,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import Select from "react-select";
import { statusDropDown, priorityDropDown, usersDropDown } from "../service";
import { useGetAgents, useGetClients } from "../hook/useGetTicket";
import { Controller, useForm } from "react-hook-form";
import { createTicketSchema } from "../schema/ticket.schema";
import { zodResolver } from "@hookform/resolvers/zod";

const TicketCreationForm = ({
  onSubmitForm,
  user,
  isOpenModal,
  closeModal,
}) => {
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

  const { role } = user;

  const handleFormSubmit = (data) => {
    onSubmitForm(data);
  };

  return (
    <div>
      <Modal show={isOpenModal} onClose={closeModal} popup>
        <ModalHeader />
        <ModalBody>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="space-y-6">
              <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                <div />

                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Create Ticket
                </h3>

                <Button
                  type="button"
                  color="light"
                  className="justify-self-end hover:cursor-pointer"
                  onClick={closeModal}
                >
                  ✕
                </Button>
              </div>

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="title">Title</Label>
                </div>
                <TextInput id="title" {...register("title")} />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.title.message}
                  </p>
                )}
              </div>
              <div>
                <div className="mb-2 block">
                  <Label htmlFor="description">description</Label>
                </div>
                <TextInput
                  id="description"
                  type="text"
                  {...register("description")}
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>
              {role !== "client" && (
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="assignedTo">Assigned To</Label>
                  </div>
                  <Controller
                    name="assignedTo"
                    control={control}
                    render={({ field }) => {
                      return (
                        <Select
                          options={agentsDropDown}
                          value={
                            agentsDropDown.find(
                              (option) => option.value === field.value,
                            ) || null
                          }
                          onChange={(option) =>
                            field.onChange(option?.value || "")
                          }
                        />
                      );
                    }}
                  />

                  {errors.assignedTo && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.assignedTo.message}
                    </p>
                  )}
                </div>
              )}

              {role !== "client" && (
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="clientId">Client</Label>
                  </div>
                  <Controller
                    name="clientId"
                    control={control}
                    render={({ field }) => {
                      return (
                        <Select
                          value={
                            clientsDropDown.find(
                              (option) => option.value === field.value,
                            ) || null
                          }
                          onChange={(option) =>
                            field.onChange(option?.value || "")
                          }
                          options={clientsDropDown}
                        />
                      );
                    }}
                  />
                  {errors.clientId && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.clientId.message}
                    </p>
                  )}
                </div>
              )}
              {role !== "client" && (
                <div>
                  <div className="mb-2 block">
                    <Label htmlFor="status">Status</Label>
                  </div>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => {
                      return (
                        <Select
                          value={
                            statusDropDown.find(
                              (option) => option.value === field.value,
                            ) || null
                          }
                          onChange={(option) =>
                            field.onChange(option?.value || "")
                          }
                          options={statusDropDown}
                        />
                      );
                    }}
                  />

                  {errors.status && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.status.message}
                    </p>
                  )}
                </div>
              )}

              <div>
                <div className="mb-2 block">
                  <Label htmlFor="priority">Priority</Label>
                </div>

                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => {
                    return (
                      <Select
                        options={priorityDropDown}
                        value={
                          priorityDropDown.find(
                            (option) => option.value === field.value,
                          ) || null
                        }
                        onChange={(option) =>
                          field.onChange(option?.value || "")
                        }
                      />
                    );
                  }}
                />

                {errors.priority && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.priority.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create"}
                </Button>
              </div>
            </div>
          </form>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default TicketCreationForm;
