import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useAcceptInvite } from "../hooks/useTeams";
import { zodResolver } from "@hookform/resolvers/zod";
import { inviteAcceptSchema } from "../schema/team.schema";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authenticated } from "../../auth/authSlice";

const InviteAccept = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(inviteAcceptSchema),
  });

  const { mutate: acceptInvite } = useAcceptInvite();
  const [searchQuery] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const token = searchQuery.get("token");

  if (!token) {
    return (
      <p className="text-center mt-20">This invite link is missing token</p>
    );
  }

  const handleInviteFormSubmission = (data) => {
    console.log("handle submit is handled ", data);
    acceptInvite(
      { token, ...data },
      {
        onSuccess: (user) => {
          console.log("accpeted invite user ", user);
          dispatch(authenticated(user));
          navigate("/tickets");
        },
      },
    );
  };

  return (
    <div className="flex flex-col items-center justify-center border-1 mx-auto p-6 rounded-2xl">
      <h1 className="text-xl font-semibold mb-1">Accept your invite</h1>
      <p className="text-sm text-gray-400 mb-6">
        Set up your account to join the workspace.
      </p>

      <form
        className="flex max-w-md flex-col gap-4"
        onSubmit={handleSubmit(handleInviteFormSubmission)}
      >
        <div>
          <div className="mb-2 block">
            <Label className="!text-black" htmlFor="username">
              username
            </Label>
          </div>
          <TextInput id="username" type="text" {...register("username")} />
          {errors.username && (
            <p className="mt-1 text-sm text-red-500">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <div className="mb-2 block">
            <Label className="!text-black" htmlFor="password">
              Your password
            </Label>
          </div>
          <TextInput id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          className="hover:cursor-pointer"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Submitting" : "Submit"}
        </Button>
      </form>
    </div>
  );
};

export default InviteAccept;
