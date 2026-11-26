import final_logo from "../../../assets/logo_1.png";
import { FiCheckCircle, FiLayers, FiShield, FiSend } from "react-icons/fi";

const AuthBranding = () => {
  const highlights = [
    {
      icon: FiLayers,
      title: "Streamlined Ticket Tracking",
      desc: "Centralize requests and eliminate scattered email threads.",
    },
    {
      icon: FiSend,
      title: "Interactive Client Portals",
      desc: "Fast, real-time messaging that clients actually love using.",
    },
    {
      icon: FiShield,
      title: "Role-Based Workspaces",
      desc: "Fine-grained permissions for admins, agents, and clients.",
    },
  ];

  return (
    <section className="relative flex flex-col justify-between p-8 sm:p-12 lg:p-16 bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 text-white dark:from-slate-950 dark:via-blue-950/80 dark:to-slate-950 dark:border-r dark:border-slate-800/80 overflow-hidden">
      {/* Subtle ambient background glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

      {/* Top: Logo & Title */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center p-2 ring-1 ring-white/20 shadow-sm">
          <img
            className="w-full h-full object-contain"
            alt="OrbitDesk logo"
            src={final_logo}
          />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white leading-none">
            OrbitDesk
          </h1>
          <span className="text-[11px] font-medium text-blue-200 tracking-wider uppercase">
            Operations Platform
          </span>
        </div>
      </div>

      {/* Middle: Headline & Value Highlights */}
      <div className="relative z-10 my-12 sm:my-16 space-y-8">
        <div className="space-y-3 max-w-lg">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
            All your client work, in one unified workspace.
          </h2>
          <p className="text-sm sm:text-base text-blue-100/90 dark:text-slate-300 leading-relaxed">
            Track requests, reply to client inquiries in real time, and maintain transparency across your entire team.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="space-y-4 max-w-md">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-3.5 p-3 rounded-xl bg-white/5 backdrop-blur-xs border border-white/10 shadow-xs"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 mt-0.5 text-blue-200">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-blue-100/80 dark:text-slate-400 mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer / Social Proof */}
      <div className="relative z-10 pt-4 border-t border-white/10 text-xs text-blue-200/80 dark:text-slate-400 flex items-center gap-2">
        <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>Trusted by digital agencies, consulting firms, and modern dev teams</span>
      </div>
    </section>
  );
};

export default AuthBranding;
