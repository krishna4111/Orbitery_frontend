import MessageBubble from "./MessageBubble";
import { useGetTicketsMessages } from "../hook/useGetTicket";
import { Button, TextInput } from "flowbite-react";
import { useSendMessage } from "../hook/useTickets";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendMessageSchema } from "../schema/ticket.schema";

const TicketChat = ({ ticketId, user }) => {
  const {
    register,
    handleSubmit,
    formState: { onSubmitting, errors },
    reset,
  } = useForm({
    resolver: zodResolver(sendMessageSchema),
  });

  const {
    data: messages,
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
    return <p>Loading...</p>;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <div className=" flex flex-col gap-4 h-[70vh] text-white">
      <h1 className="text-xl font-bold text-center mb-4 shrink-0">
        Conversations
      </h1>

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-4 pr-2 [color-scheme:dark]">
        {messages.length === 0 ? (
          <p>Start the conversation here</p>
        ) : (
          messages.map((message) => {
            const isMine = user._id === message.authorId?._id;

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

      <form
        onSubmit={handleSubmit(handleSendMessage)}
        className="shrink-0 pt-4"
      >
        <div className="flex gap-4">
          <TextInput
            className="w-[75%]"
            size="md"
            {...register("message")}
          ></TextInput>
          {errors.message && (
            <p className="text-sm font-bold text-red-500">
              {errors.message.message}
            </p>
          )}
          <Button
            type="submit"
            disabled={onSubmitting}
            className="hover:cursor-pointer"
          >
            {onSubmitting ? "Sending" : "Send"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TicketChat;
