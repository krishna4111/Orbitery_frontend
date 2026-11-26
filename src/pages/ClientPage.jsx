import { FiBriefcase } from "react-icons/fi";

const ClientPage = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Clients & Portals
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage client accounts, external contacts, and dedicated workspace portals.
        </p>
      </div>

      {/* Overview Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-8 sm:p-12 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4 shadow-xs">
          <FiBriefcase className="w-7 h-7" />
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Client Directory
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
          Clients are managed and mapped to tickets automatically through team invitations. You can filter and assign client accounts directly within the Tickets workflow.
        </p>
      </div>
    </div>
  );
};

export default ClientPage;
