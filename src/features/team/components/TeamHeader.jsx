import { Button } from "flowbite-react";
import { FaPlus } from "react-icons/fa6";

const TeamHeader = () => {
  return (
    <div className="text-white flex justify-between items-center mb-6">
      <div>
        <h1 className="text-4xl font-bold">Team</h1>
        <p className="font-semibold">Manage who has access to this workspace</p>
      </div>
      <div>
        <Button className="hover:cursor-pointer">
          <FaPlus />
          Invite Members
        </Button>
      </div>
    </div>
  );
};

export default TeamHeader;
