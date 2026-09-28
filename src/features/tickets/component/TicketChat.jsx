const TicketChat = () => {
  const username = "krishna";
  return (
    <div className="flex gap-6 text-white">
      <div className="w-10 h-10 border-1 rounded-full flex justify-center items-center bg-gray-700 text-violet-400 font-bold">
        {username?.slice(0, 2).toUpperCase()}
        {/* <img src="" alt="user-logo" /> */}
      </div>
      <div>
        <span className="mr-2">Client</span>
        <span>Time Ago</span>
        <p>comment</p>
      </div>
    </div>
  );
};

export default TicketChat;
