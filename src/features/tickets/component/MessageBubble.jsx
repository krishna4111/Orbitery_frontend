import { formatDistanceToNow } from "date-fns";
import { MdOutlineAccessTimeFilled } from "react-icons/md";

const MessageBubble = ({ message, isMine }) => {
  const { authorId, body, createdAt } = message;

  return (
    <div
      className={`p-2 flex  gap-4 text-white   max-w-[70%] items-end ${
        isMine
          ? "flex-row-reverse self-end rounded-tr-2xl rounded-bl-2xl rounded-tl-2xl"
          : "self-start rounded-tr-2xl rounded-br-2xl rounded-tl-2xl "
      }`}
    >
      {/* avathar */}
      <div className="w-9 h-9 flex justify-center items-center font-bold shrink-0 rounded-full text-violet-300 bg-gray-500">
        {authorId?.username
          ? authorId?.username.slice(0, 2).toUpperCase()
          : "Deleted User".slice(0, 2).toUpperCase()}
      </div>

      {/* body and some text */}
      <div
        className={`rounded-2xl px-4 py-2 ${
          isMine ? "rounded-br-sm bg-blue-600" : "rounded-bl-sm bg-slate-700"
        }`}
      >
        <div className={`flex items-center gap-2 `}>
          <span className="font-semibold">
            {isMine ? "You" : authorId?.username || "Deleted User"}
          </span>
          <MdOutlineAccessTimeFilled />
          <span className={isMine ? "text-blue-200" : "text-slate-400"}>
            {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
          </span>
        </div>
        <p className="whitespace-pre-wrap break-words text-sm">{body}</p>
      </div>
    </div>
  );
};

export default MessageBubble;
