"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useMemo, useRef } from "react";
import { ArrowDownCircle, Loader2, Send, StopCircle } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

interface AiAgentChatProps {
  videoId: string;
}

const messageRoleStyles: Record<string, string> = {
  user: "bg-blue-600 text-white",
  assistant: "bg-gray-100 text-gray-900 border border-gray-200",
};

export default function AiAgentChat({ videoId }: AiAgentChatProps) {
  const { user } = useUser();
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading, stop, error } =
    useChat({
      api: "/api/chat",
      body: { videoId },
      onError(err) {
        toast.error(err.message ?? "Something went wrong with the chat.");
      },
    });

  useEffect(() => {
    if (!error) return;
    toast.error(error.message ?? "Chat error occurred.");
  }, [error]);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const conversation = useMemo(
    () =>
      messages.filter(
        (message) => message.role === "user" || message.role === "assistant"
      ),
    [messages]
  );

  if (!user) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
        <ArrowDownCircle className="mb-3 h-8 w-8 text-blue-500" />
        <p className="text-sm text-gray-600">
          Sign in to brainstorm with your AI agent about this video.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <header className="border-b border-gray-100 p-4">
        <h3 className="text-lg font-semibold text-gray-900">AI Agent Chat</h3>
        <p className="mt-1 text-sm text-gray-500">
          Ask follow-up questions, request thumbnails, or analyse the transcript.
        </p>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
        {conversation.length === 0 && !isLoading ? (
          <div className="rounded-lg border border-dashed border-gray-200 bg-white/80 p-6 text-sm text-gray-600">
            <p className="font-medium text-gray-700">Try asking:</p>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li>• “Summarise the key takeaways from this video in bullet points.”</li>
              <li>• “Suggest a thumbnail concept that stands out.”</li>
              <li>• “Give me three title ideas with SEO keywords.”</li>
            </ul>
          </div>
        ) : (
          conversation.map((message) => (
            <div
              key={message.id}
              className={`w-fit max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                messageRoleStyles[message.role] ?? "bg-white text-gray-900"
              }`}
            >
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                  ul: ({ children }) => (
                    <ul className="mb-2 list-disc space-y-1 pl-4 last:mb-0">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-2 list-decimal space-y-1 pl-4 last:mb-0">{children}</ol>
                  ),
                  code: ({ children }) => (
                    <code className="rounded bg-black/10 px-1.5 py-0.5 text-xs">{children}</code>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ))
        )}

        {isLoading ? (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Thinking...
          </div>
        ) : null}

        <div ref={scrollAnchorRef} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!input.trim() || isLoading) return;
          handleSubmit(event);
        }}
        className="border-t border-gray-100 bg-white p-3"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={handleInputChange}
            placeholder="Ask about the transcript, request assets, or plan your next video..."
            className="max-h-36 min-h-[52px] flex-1 resize-none rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            disabled={isLoading}
          />

          <div className="flex flex-col gap-2">
            {isLoading ? (
              <button
                type="button"
                onClick={() => {
                  stop();
                  toast.info("Generation stopped.");
                }}
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <StopCircle className="mr-1 h-4 w-4" />
                Stop
              </button>
            ) : null}
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

