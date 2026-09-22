import AuthBranding from "../features/auth/components/AuthBranding";
import InviteAccept from "../features/team/components/InviteAccept";

const TeamInviteAcceptPage = () => {
  return (
    <div className="flex items-center">
      <AuthBranding />
      <InviteAccept />
    </div>
  );
};

export default TeamInviteAcceptPage;
