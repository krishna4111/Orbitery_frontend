import AuthBranding from "../features/auth/components/AuthBranding";
import InviteAccept from "../features/team/components/InviteAccept";
import ThemeToggle from "../components/ThemeToggle";

const TeamInviteAcceptPage = () => {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative">
      {/* Floating Theme Toggle */}
      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xs border border-slate-200 dark:border-slate-800 shadow-xs" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
        <AuthBranding />
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <InviteAccept />
        </div>
      </div>
    </main>
  );
};

export default TeamInviteAcceptPage;
