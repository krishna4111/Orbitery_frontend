import { formatDistanceToNow } from "date-fns";
import { FiClock } from "react-icons/fi";

const MessageBubble = ({ message, isMine }) => {
  const { authorId, body, createdAt } = message;
  const username = authorId?.username || "Deleted User";
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <div
      className={`flex items-end gap-2.5 max-w-[88%] sm:max-w-[75%] ${
        isMine ? "flex-row-reverse self-end" : "self-start"
      }`}
    >
      {/* User Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-xs ${
          isMine
            ? "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white"
            : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
        }`}
      >
        {initials}
      </div>

      {/* Bubble Content */}
      <div
        className={`p-3.5 rounded-2xl ${
          isMine
            ? "bg-blue-600 text-white rounded-br-xs shadow-xs"
            : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/60 rounded-bl-xs shadow-xs"
        }`}
      >
        {/* Author & Timestamp */}
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`font-semibold text-xs ${
              isMine ? "text-white" : "text-slate-900 dark:text-slate-100"
            }`}
          >
            {isMine ? "You" : username}
          </span>
          <span className={`text-[10px] flex items-center gap-1 ${
            isMine ? "text-blue-200" : "text-slate-400 dark:text-slate-500"
          }`}>
            <FiClock className="w-2.5 h-2.5" />
            <span>
              {createdAt
                ? formatDistanceToNow(new Date(createdAt), { addSuffix: true })
                : "Just now"}
            </span>
          </span>
        </div>

        {/* Message Text */}
        <p
          className={`text-sm whitespace-pre-wrap break-words leading-relaxed ${
            isMine ? "text-white" : "text-slate-700 dark:text-slate-200"
          }`}
        >
          {body}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
