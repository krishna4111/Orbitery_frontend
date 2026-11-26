const TeamListCard = ({ invitedUser }) => {
  const { email = "", role = "agent", status = "pending", profile = "" } = invitedUser || {};

  const statusStyles = {
    pending: "bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50",
    accepted: "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50",
  };

  const roleStyles = {
    admin: "bg-purple-50 text-purple-700 border border-purple-200/80 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/50",
    agent: "bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/50",
    client: "bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700/60",
  };

  const initials = email ? email.slice(0, 2).toUpperCase() : "U";

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      {/* Left: Avatar & Email */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div>
          {profile?.url ? (
            <img
              src={profile.url}
              alt={email}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-600 to-slate-700 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
              {initials}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
            {email}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 capitalize">
            {role} • {status === "accepted" ? "Active member" : "Invite pending"}
          </p>
        </div>
      </div>

      {/* Right: Badges */}
      <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800/80 self-start sm:self-auto">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${
            roleStyles[role] || roleStyles.agent
          }`}
        >
          {role}
        </span>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${
            statusStyles[status] || statusStyles.pending
          }`}
        >
          {status === "accepted" ? "Active" : "Pending"}
        </span>
      </div>
    </div>
  );
};

export default TeamListCard;
