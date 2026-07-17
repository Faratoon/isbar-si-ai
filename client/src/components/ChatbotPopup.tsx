import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FORM_URL } from "@/data/courses";
import { trpc } from "@/lib/trpc";
import { Bot, ExternalLink, Send, Sparkles, X } from "lucide-react";
import { Streamdown } from "streamdown";

interface PopupMessage {
  role: "user" | "assistant";
  content: string;
}

const GREETING =
  "Soo dhawoow Isbar-Si AI! 👋 Wax ma kaa caawin karaa? Waxaad i weydiin kartaa wax kasta oo ku saabsan AI, chatbots, koorsooyinka, ama qorista basic-ka ah.";

const QUICK_PROMPTS = [
  "Waa maxay AI Chatbot?",
  "Sidee ku helaa koorsooyinka?",
  "Iga caawi qorista email",
];

const STORAGE_KEY = "isbarsi_popup_dismissed";

export default function ChatbotPopup() {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [messages, setMessages] = useState<PopupMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const chatMutation = trpc.chat.send.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    },
    onError: () => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Khalad ayaa dhacay — fadlan mar kale isku day. Ama buuxi foomka si aan kuula soo xiriirno: " +
            FORM_URL,
        },
      ]);
    },
  });

  // Auto-open 4 seconds after page load (once per session)
  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    const timer = setTimeout(() => {
      if (!dismissed) {
        setOpen(true);
      } else {
        setShowBubble(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-scroll on new messages
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, chatMutation.isPending]);

  const send = (content: string) => {
    const text = content.trim();
    if (!text || chatMutation.isPending) return;
    const next: PopupMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    chatMutation.mutate({
      messages: next.map((m) => ({ role: m.role, content: m.content })),
    });
  };

  const close = () => {
    setOpen(false);
    setShowBubble(true);
    sessionStorage.setItem(STORAGE_KEY, "1");
  };

  // Floating button when closed
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        aria-label="Fur AI Chat"
      >
        <Bot className="w-7 h-7" />
        {showBubble && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-background animate-pulse" />
        )}
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 right-0 sm:bottom-5 sm:right-5 z-50 w-full sm:w-[380px] h-[100dvh] sm:h-[540px] sm:rounded-2xl border border-border bg-background shadow-2xl shadow-black/40 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-2.5">
          <div className="relative w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-card" />
          </div>
          <div>
            <div className="font-black text-sm flex items-center gap-1.5">
              Isbar-Si AI <Sparkles className="w-3 h-3 text-primary" />
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold">Online — diyaar</div>
          </div>
        </div>
        <button
          onClick={close}
          className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
          aria-label="Xir"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Greeting */}
        <div className="flex gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div className="rounded-2xl rounded-tl-sm bg-card border border-border px-3.5 py-2.5 text-sm leading-relaxed max-w-[85%]">
            {GREETING}
          </div>
        </div>

        {/* Quick prompts (only before first user message) */}
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pl-9">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="text-xs px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary font-semibold hover:bg-primary/15 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <div className="rounded-2xl rounded-tr-sm bg-primary text-primary-foreground px-3.5 py-2.5 text-sm leading-relaxed max-w-[85%]">
                {m.content}
              </div>
            </div>
          ) : (
            <div key={i} className="flex gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-card border border-border px-3.5 py-2.5 text-sm leading-relaxed max-w-[85%] prose prose-sm prose-invert prose-p:my-1 prose-pre:my-2">
                <Streamdown>{m.content}</Streamdown>
              </div>
            </div>
          )
        )}

        {chatMutation.isPending && (
          <div className="flex gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-4 h-4 text-primary" />
            </div>
            <div className="rounded-2xl rounded-tl-sm bg-card border border-border px-4 py-3">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Form CTA strip (appears after conversation begins) */}
      {messages.length >= 2 && (
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-primary bg-primary/5 border-t border-border hover:bg-primary/10 transition-colors"
        >
          Ma rabtaa links-ka koorsada? Buuxi foomka <ExternalLink className="w-3 h-3" />
        </a>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 px-3 py-3 border-t border-border bg-card"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Halkan ku qor fariintaada..."
          className="flex-1 bg-secondary rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-muted-foreground"
        />
        <Button
          type="submit"
          size="icon"
          disabled={!input.trim() || chatMutation.isPending}
          className="rounded-xl shrink-0"
          aria-label="Dir"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}
