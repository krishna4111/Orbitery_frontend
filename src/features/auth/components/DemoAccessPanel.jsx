import { FiShield, FiUserCheck, FiUser, FiZap } from "react-icons/fi";

const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD || "Demo@1234";

const DEMO_ACCOUNTS = [
  {
    role: "Admin",
    hint: "Full workspace & analytics",
    email: "admin@orbitdesk.demo",
    icon: FiShield,
  },
  {
    role: "Agent",
    hint: "Assigned ticket queue",
    email: "agent@orbitdesk.demo",
    icon: FiUserCheck,
  },
  {
    role: "Client",
    hint: "Customer ticket portal",
    email: "client@orbitdesk.demo",
    icon: FiUser,
  },
];

const DemoAccessPanel = ({ onDemoLogin, isLoading }) => {
  return (
    <div className="mt-6 rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/25 p-4">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-900 dark:text-blue-200">
          <FiZap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
          <span>Instant Demo Access</span>
        </div>
        <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-200/80 dark:border-slate-700/80">
          Pass: {DEMO_PASSWORD}
        </span>
      </div>

      <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-3">
        Click any role below to sign in immediately with pre-seeded workspace data:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {DEMO_ACCOUNTS.map(({ role, hint, email, icon: Icon }) => (
          <button
            key={role}
            type="button"
            disabled={isLoading}
            onClick={() => onDemoLogin({ email, password: DEMO_PASSWORD })}
            title={`${email} / ${DEMO_PASSWORD}`}
            className="flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2 sm:gap-1 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/40 dark:hover:bg-blue-950/40 disabled:opacity-50 transition text-left cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                {role}
              </span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
              {hint}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DemoAccessPanel;
