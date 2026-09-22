import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { teamInviteSchema } from "../schema/team.schema";
import { useSendInvite } from "../hooks/useTeams";
import { isPending } from "@reduxjs/toolkit";

const TeamInviteForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(teamInviteSchema),
  });

  const { mutate: sendInvite, error } = useSendInvite();

  const handleTeamInvite = (data) => {
    sendInvite(data, {
      onSuccess: (res) => {
        reset(); //clears the form for next invite
      },
    });
  };

  return (
    <div className="mt-16 w-full ">
      <form
        className="flex justify-between items-center gap-4"
        onSubmit={handleSubmit(handleTeamInvite)}
      >
        <div className="w-36 flex-1 ">
          <TextInput
            id="email"
            type="email"
            placeholder="name@flowbite.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="w-50">
          <Select id="role" {...register("role")}>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
            <option value="client">Client</option>
          </Select>
          {errors.role && (
            <p className="mt-1 text-sm text-red-500">{errors.role.message}</p>
          )}
        </div>
        <Button
          disabled={isSubmitting}
          type="submit"
          className="hover:cursor-pointer"
        >
          {isPending ? "Sending" : "Submit"}
        </Button>
      </form>
    </div>
  );
};

export default TeamInviteForm;
