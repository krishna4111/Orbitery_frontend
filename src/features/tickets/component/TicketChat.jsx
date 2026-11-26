import MessageBubble from "./MessageBubble";
import { useGetTicketsMessages } from "../hook/useGetTicket";
import { useSendMessage } from "../hook/useTickets";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendMessageSchema } from "../schema/ticket.schema";
import { FiSend, FiMessageSquare } from "react-icons/fi";

const TicketChat = ({ ticketId, user }) => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, onSubmitting, errors },
    reset,
  } = useForm({
    resolver: zodResolver(sendMessageSchema),
  });

  const isSending = isSubmitting || onSubmitting;

  const {
    data: messages = [],
    isLoading,
    isError,
    error,
  } = useGetTicketsMessages(ticketId);

  const { mutate: sendMessage } = useSendMessage();

  const handleSendMessage = (data) => {
    sendMessage(
      { ...data, ticketId },
      {
        onSuccess: () => {
          reset();
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center">
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading conversation...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 text-sm">
        {error?.message || "Failed to load conversation history."}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[520px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <FiMessageSquare className="w-5 h-5 text-blue-500" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Discussion & Activity
          </h2>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {messages.length} {messages.length === 1 ? "Message" : "Messages"}
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-3 py-4 pr-1">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400 dark:text-slate-500">
            <FiMessageSquare className="w-10 h-10 stroke-1 mb-2 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No messages yet
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Leave a note or reply to start collaborating on this ticket.
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isMine = user?._id === message.authorId?._id;
            return (
              <MessageBubble
                key={message._id}
                isMine={isMine}
                message={message}
              />
            );
          })
        )}
      </div>

      {/* Message Composer Form */}
      <form
        onSubmit={handleSubmit(handleSendMessage)}
        className="shrink-0 pt-3 border-t border-slate-100 dark:border-slate-800"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <input
              type="text"
              autoComplete="off"
              placeholder="Write a message or reply..."
              {...register("message")}
              className="flex-1 px-4 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 transition cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span>{isSending ? "Sending..." : "Send"}</span>
              <FiSend className="w-4 h-4" />
            </button>
          </div>
          {errors.message && (
            <p className="text-xs font-medium text-red-500 pl-1">
              {errors.message.message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default TicketChat;
