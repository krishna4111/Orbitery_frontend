const TeamListCard = ({ invitedUser }) => {
  const { email, role, status, profile = "" } = invitedUser;

  const statusStyles = {
    pending: "bg-amber-400/20 text-amber-400",
    accepted: "bg-green-400/20 text-green-400",
  };

  const roleStyles = {
    admin: "bg-purple-400/20 text-purple-400",
    agent: "bg-blue-400/20 text-blue-400",
    client: "bg-slate-400/20 text-slate-400",
  };

  return (
    <div className="bg-gray-700 p-4 rounded-xl mt-8 flex justify-between items-center text-white">
      <div className="flex gap-6 items-center">
        <div>
          {profile ? (
            <img src={profile?.url} alt="profile pic" />
          ) : (
            <div className="w-10 h-10 bg-slate-500 rounded-full text-sm font-semibold text-gray-300 flex justify-center items-center">
              {email.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
        <div>
          {/* <p className="text-md font-semibold">{username}</p> */}
          <p className="text-slate-400 text-sm font-semibold">{email}</p>
        </div>
      </div>
      <div className="flex gap-6 items-center">
        <p className={`${roleStyles[role]} p-2 rounded-3xl`}>{role}</p>

        <p className={`${statusStyles[status]} p-2 rounded-3xl`}>{status}</p>
      </div>
    </div>
  );
};

export default TeamListCard;
