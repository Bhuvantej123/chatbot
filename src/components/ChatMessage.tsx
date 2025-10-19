import { User, Bot } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-4 p-6 ${
        isUser ? "bg-transparent" : "bg-zinc-900/50"
      }`}
    >
      <Avatar className={`w-8 h-8 flex-shrink-0 ${isUser ? "bg-blue-600" : "bg-green-600"}`}>
        <AvatarFallback className={isUser ? "bg-blue-600" : "bg-green-600"}>
          {isUser ? (
            <User className="w-5 h-5 text-white" />
          ) : (
            <Bot className="w-5 h-5 text-white" />
          )}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-2">
        <div className="text-zinc-300 whitespace-pre-wrap leading-relaxed">
          {message.content}
        </div>
      </div>
    </div>
  );
}
