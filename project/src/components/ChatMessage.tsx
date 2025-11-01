import { Bot, User } from 'lucide-react';
import type { Message } from '../types/gemini';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex gap-3 p-4 ${
        isUser ? 'bg-white' : 'bg-blue-50'
      } rounded-lg`}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? 'bg-gray-200' : 'bg-blue-500'
        }`}
      >
        {isUser ? (
          <User className="w-5 h-5 text-gray-700" />
        ) : (
          <Bot className="w-5 h-5 text-white" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 mb-1">
          {isUser ? 'You' : 'AI Assistant'}
        </p>
        <p className="text-gray-800 whitespace-pre-wrap break-words">
          {message.content}
        </p>
      </div>
    </div>
  );
}
