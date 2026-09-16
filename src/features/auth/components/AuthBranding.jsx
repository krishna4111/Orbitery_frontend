import final_logo from "../../../assets/logo_1.png";
import { IoTicketOutline } from "react-icons/io5";
import { SiFusionauth } from "react-icons/si";
import { IoAppsSharp } from "react-icons/io5";

const AuthBranding = () => {
  return (
    <section className="min-h-screen p-4 flex flex-col bg-gradient-to-r from-blue-200 to-cyan-200 gap-16">
      {/* <div className="p-4 flex flex-col bg-gradient-to-r from-blue-200 to-cyan-200 gap-16"> */}
      {/* logo + application name */}
      <div className="flex gap-2 text-3xl font-bold mt-6 items-center justify-center">
        <img className="w-12 h-12" alt="orbitery_logo" src={final_logo} />
        <h1>OrbitDesk</h1>
      </div>

      {/* Branding */}
      <div className="flex flex-col gap-4">
        <h1 className="font-bold text-xl">
          All your client work, in one shared workspace
        </h1>
        <p className="font-bold mt-2">
          Track requests, reply to clients and keep every project visible to
          your whole team.
        </p>
        <div className="flex items-center gap-2 font-semibold ml-6">
          <IoTicketOutline />
          <p>Ticketing tracking build for agencies</p>
        </div>
        <div className="flex items-center gap-2 font-semibold ml-6">
          <IoAppsSharp />
          <p>A portal your client actually check</p>
        </div>
        <div className="flex items-center gap-2 font-semibold ml-6">
          <SiFusionauth />
          <p>Role based access for every team</p>
        </div>
      </div>

      {/* footer text */}
      <div className="mt-32 text-slate-500/60">
        <p>Trusted by small agencies and freelancing teams</p>
      </div>
      {/* </div> */}
    </section>
  );
};

export default AuthBranding;
