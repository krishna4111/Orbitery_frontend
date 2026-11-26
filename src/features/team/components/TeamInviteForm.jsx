import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { teamInviteSchema } from "../schema/team.schema";
import { useSendInvite } from "../hooks/useTeams";
import { FiMail, FiSend, FiAlertCircle } from "react-icons/fi";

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
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <div
      id="team-invite-card"
      className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs"
    >
      <div className="mb-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Invite Collaborator
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Send an invitation link with assigned workspace role permissions.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
          <FiAlertCircle className="w-4 h-4 shrink-0" />
          <span>{error.message || "Failed to dispatch invitation."}</span>
        </div>
      )}

      <form
        className="flex flex-col sm:flex-row gap-3 items-start"
        onSubmit={handleSubmit(handleTeamInvite)}
      >
        {/* Email input */}
        <div className="flex-1 w-full">
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="email"
              type="email"
              placeholder="colleague@company.com"
              {...register("email")}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Role select */}
        <div className="w-full sm:w-44">
          <select
            id="role"
            {...register("role")}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition cursor-pointer"
          >
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
            <option value="client">Client</option>
          </select>
          {errors.role && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.role.message}
            </p>
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 transition cursor-pointer shadow-xs shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <span>{isSubmitting ? "Inviting..." : "Send Invite"}</span>
          <FiSend className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default TeamInviteForm;
