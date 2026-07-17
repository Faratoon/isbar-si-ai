import { useState } from "react";
import { AIChatBox, type Message } from "@/components/AIChatBox";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Bot, RotateCcw, Sparkles } from "lucide-react";

const SUGGESTED_PROMPTS = [
  "Waa maxay AI Chatbot?",
  "Sidee ku dhisaa Telegram bot Python ah?",
  "Ii sharax ManyChat iyo Botpress farqigooda",
  "Maxaan ku bilaabaa barashada Python?",
  "Waa maxay Zapier iyo Make?",
  "Sidee lacag looga sameeyaa chatbots?",
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);

  const chatMutation = trpc.chat.send.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    },
    onError: () => {
      toast.error("Khalad ayaa dhacay — fadlan mar kale isku day.");
      // Remove the pending user message context is fine; keep messages as-is
    },
  });

  const handleSend = (content: string) => {
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    chatMutation.mutate({
      messages: next
        .filter((m) => m.role !== "system")
        .map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
    });
  };

  const handleReset = () => {
    setMessages([]);
    chatMutation.reset();
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      <div className="container flex-1 flex flex-col py-6 md:py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black flex items-center gap-2">
                Isbar-Si AI Chat
                <Sparkles className="w-4 h-4 text-primary" />
              </h1>
              <p className="text-sm text-muted-foreground">
                Kaaliyahaaga AI — weydii wax kasta oo ku saabsan AI, chatbots, Python & automation
              </p>
            </div>
          </div>
          {messages.length > 0 && (
            <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sheeko cusub</span>
            </Button>
          )}
        </div>

        {/* Chat box */}
        <AIChatBox
          messages={messages}
          onSendMessage={handleSend}
          isLoading={chatMutation.isPending}
          placeholder="Halkan ku qor su'aashaada..."
          emptyStateMessage="Salaan! Waxaan ahay Isbar-Si AI — su'aal i weydii ama dooro mid ka mid ah kuwan hoose"
          suggestedPrompts={SUGGESTED_PROMPTS}
          height="calc(100vh - 14rem)"
          className="flex-1"
        />
      </div>
    </div>
  );
}
