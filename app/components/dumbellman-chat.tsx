"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const greetingMessage: ChatMessage = {
  role: "assistant",
  content:
    "Hey there! I’m Dumbellman, your workout buddy. Ask me about training, exercise form, or recovery. What questions or workout advice can I help with?",
};

function DumbellmanAvatar({ compact = false }: { compact?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`dumbellman-avatar${compact ? " dumbellman-avatar-compact" : ""}`}
    >
      <Image
        alt=""
        fill
        quality={75}
        sizes={compact ? "34px" : "(max-width: 600px) 76px, 108px"}
        src="/Fierce Green-Glow Fitness Mascot.png"
      />
    </span>
  );
}

function renderInlineMarkdown(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

function AssistantMessageContent({ content }: { content: string }) {
  const blocks: Array<
    | { type: "paragraph"; text: string }
    | { type: "heading"; text: string; level: number }
    | { type: "list"; items: string[]; ordered: boolean }
  > = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];
  let orderedList: boolean | null = null;

  function flushParagraph() {
    if (paragraphLines.length) {
      blocks.push({ type: "paragraph", text: paragraphLines.join(" ") });
      paragraphLines = [];
    }
  }

  function flushList() {
    if (listItems.length) {
      blocks.push({ type: "list", items: listItems, ordered: orderedList ?? false });
      listItems = [];
      orderedList = null;
    }
  }

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", text: heading[2], level: heading[1].length });
      continue;
    }

    const unorderedItem = line.match(/^[-*+]\s+(.+)$/);
    const orderedItem = line.match(/^\d+[.)]\s+(.+)$/);
    const listItem = orderedItem ?? unorderedItem;
    if (listItem) {
      flushParagraph();
      const isOrdered = Boolean(orderedItem);
      if (listItems.length && orderedList !== isOrdered) {
        flushList();
      }
      orderedList = isOrdered;
      listItems.push(listItem[1]);
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return (
    <div className="dumbellman-rich-text">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          if (block.level === 1) {
            return <h2 key={index}>{renderInlineMarkdown(block.text)}</h2>;
          }
          if (block.level === 2) {
            return <h3 key={index}>{renderInlineMarkdown(block.text)}</h3>;
          }
          return <h4 key={index}>{renderInlineMarkdown(block.text)}</h4>;
        }

        if (block.type === "list") {
          const items = block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInlineMarkdown(item)}</li>
          ));
          return block.ordered ? (
            <ol key={index}>{items}</ol>
          ) : (
            <ul key={index}>{items}</ul>
          );
        }

        return <p key={index}>{renderInlineMarkdown(block.text)}</p>;
      })}
    </div>
  );
}

function getErrorMessage(data: unknown, fallback: string) {
  if (
    typeof data === "object" &&
    data !== null &&
    "error" in data &&
    typeof data.error === "string"
  ) {
    return data.error;
  }

  return fallback;
}

export default function DumbellmanChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([greetingMessage]);
  const [context, setContext] = useState<ChatMessage[]>([greetingMessage]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || isLoading) {
      return;
    }

    const nextMessages = [...messages, { role: "user" as const, content }];
    const requestMessages = [...context, { role: "user" as const, content }];
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setIsLoading(true);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      const response = await fetch("/api/dumbellman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestMessages.slice(-12) }),
      });
      const data: unknown = await response.json();

      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Dumbellman could not reply. Please try again."));
      }

      if (
        typeof data !== "object" ||
        data === null ||
        !("reply" in data) ||
        typeof data.reply !== "string"
      ) {
        throw new Error("Dumbellman sent an unreadable reply. Please try again.");
      }

      const assistantMessage = { role: "assistant" as const, content: data.reply };
      setContext([...requestMessages, assistantMessage].slice(-12));
      setMessages([...nextMessages, assistantMessage]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Dumbellman could not reply. Please try again.",
      );
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <main className="dumbellman-page">
      <div aria-hidden="true" className="dumbellman-background">
        <Image
          alt=""
          fetchPriority="high"
          fill
          preload
          quality={75}
          sizes="100vw"
          src="/Sunlit Minimal Home Gym.png"
        />
      </div>
      <header className="dumbellman-topbar">
        <Link aria-label="Back to GymCom home" className="dumbellman-back" href="/">
          <span aria-hidden="true">←</span>
          <span>GymCom</span>
        </Link>
      </header>

      <div className="dumbellman-content">
        <section aria-labelledby="dumbellman-title" className="dumbellman-intro">
          <DumbellmanAvatar />
          <div className="dumbellman-intro-copy">
            <p className="dumbellman-eyebrow">YOUR AI TRAINING PARTNER</p>
            <h1 id="dumbellman-title">Hey, I’m Dumbellman.</h1>
            <p>Ask me anything about your workout.</p>
          </div>
        </section>

        <section aria-label="Conversation with Dumbellman" className="dumbellman-chat">
          <div className="dumbellman-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`dumbellman-message dumbellman-message-${message.role}`}
                key={`${index}-${message.role}`}
              >
                {message.role === "assistant" && <DumbellmanAvatar compact />}
                {message.role === "assistant" ? (
                  <AssistantMessageContent content={message.content} />
                ) : (
                  <p>{message.content}</p>
                )}
              </div>
            ))}
            {isLoading && (
              <div
                aria-label="Dumbellman is thinking"
                className="dumbellman-message dumbellman-message-assistant dumbellman-thinking"
                role="status"
              >
                <DumbellmanAvatar compact />
                <p aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </p>
              </div>
            )}
            {error && (
              <p className="dumbellman-error" role="alert">
                {error}
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="dumbellman-composer" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="dumbellman-question">
              Your workout question
            </label>
            <textarea
              autoComplete="off"
              id="dumbellman-question"
              maxLength={2_000}
              onChange={(event) => {
                setDraft(event.currentTarget.value);
                event.currentTarget.style.height = "auto";
                event.currentTarget.style.height = `${Math.min(event.currentTarget.scrollHeight, 140)}px`;
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask your workout question..."
              ref={textareaRef}
              rows={1}
              value={draft}
            />
            <button
              aria-label={isLoading ? "Dumbellman is replying" : "Lift"}
              className="dumbellman-lift"
              disabled={!draft.trim() || isLoading}
              type="submit"
            >
              {isLoading ? "..." : "Lift"}
              <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                <path
                  d="M3 8v4m3-6v8m8-8v8m3-6v4M6 10h8"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </svg>
            </button>
          </form>
          <p className="dumbellman-footnote">Enter to send · Shift + Enter for a new line</p>
        </section>
      </div>
    </main>
  );
}
