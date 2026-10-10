import { useForm } from "react-hook-form";
import { useAcceptInvite } from "../hooks/useTeams";
import { zodResolver } from "@hookform/resolvers/zod";
import { inviteAcceptSchema } from "../schema/team.schema";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authenticated } from "../../auth/authSlice";
import { FiUser, FiLock, FiAlertTriangle } from "react-icons/fi";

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
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/50 rounded-2xl p-8 text-center shadow-xs">
        <FiAlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Missing Invite Token
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
          This invite link appears to be incomplete or expired. Please check your invitation email or contact your workspace admin.
        </p>
      </div>
    );
  }

  const handleInviteFormSubmission = (data) => {
    acceptInvite(
      { token, ...data },
      {
        onSuccess: (user) => {
          dispatch(authenticated(user));
          navigate("/tickets");
        },
      },
    );
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Accept Workspace Invite
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Set up your credentials to join your team&apos;s workspace.
        </p>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(handleInviteFormSubmission)}
      >
        {/* Username Field */}
        <div>
          <label
            htmlFor="username"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Username
          </label>
          <div className="relative">
            <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="username"
              type="text"
              placeholder="e.g. john_doe"
              {...register("username")}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
          {errors.username && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Choose Password
          </label>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 transition cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        >
          {isSubmitting ? "Joining workspace..." : "Accept & Join Workspace"}
        </button>
      </form>
    </div>
  );
};

export default InviteAccept;
