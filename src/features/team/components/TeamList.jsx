import TeamListCard from "./TeamListCard";
import { FiUsers } from "react-icons/fi";

const TeamList = ({ invitedUsers = [] }) => {
  if (invitedUsers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl my-4">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 mb-3">
          <FiUsers className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
          No team members found
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mt-1">
          No workspace collaborators match your current filter. Invite someone above or clear your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {invitedUsers.map((invite) => {
        return (
          <TeamListCard key={invite._id.toString()} invitedUser={invite} />
        );
      })}
    </div>
  );
};

export default TeamList;
