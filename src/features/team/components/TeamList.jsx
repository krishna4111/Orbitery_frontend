import TeamListCard from "./TeamListCard";

const TeamList = ({ invitedUsers }) => {
  return (
    <div>
      {invitedUsers.map((invite) => {
        return (
          <TeamListCard key={invite._id.toString()} invitedUser={invite} />
        );
      })}
    </div>
  );
};

export default TeamList;
