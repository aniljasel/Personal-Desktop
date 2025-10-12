import React, { useRef, useState } from "react";
import { Bot } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const ChatBotPanel = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your AI assistant powered by Anil Kumar. Feel free to ask me anything!" },
  ]);
  const [input, setInput] = useState("");
  // Your actual Groq API key - set permanently
  const apiKey = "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";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll down when a new message is added
  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const callGroqAPI = async (message: string) => {
    const chatHistory = [
      ...messages,
      { role: "user", content: message },
    ];

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        messages: chatHistory,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "I'm here to help! Please ask me anything.";
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setLoading(true);
    setError("");

    try {
      const reply = await callGroqAPI(input);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply },
      ]);
      setInput("");
    } catch (err: any) {
      console.error("ChatBot error:", err);
      let errorMessage = "Failed to get AI response: " + (err?.message || "Unknown error");
      
      if (err.message.includes("quota")) {
        errorMessage = "API quota exceeded. Please check your Groq account or try again later.";
      } else if (err.message.includes("401")) {
        errorMessage = "Invalid API key. Please check your Groq API key configuration.";
      }
      
      setError(errorMessage);
    }
    setLoading(false);
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-16 right-6 z-50 shadow-2xl animate-fade-in w-full max-w-md bg-white border border-gray-300 flex flex-col"
      style={{ height: 450, borderRadius: "20px" }}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2 font-medium">
          <Bot className="text-blue-500" size={20} />
          AI Assistant (Groq)
        </div>
        <button
          onClick={onClose}
          className="hover:bg-gray-100 p-1 transition"
          aria-label="Close Chat"
          style={{ borderRadius: "10px" }}
        >
          <span className="sr-only">Close</span>
          <svg width={22} height={22} stroke="currentColor" className="text-gray-500"><line x1="6" y1="6" x2="16" y2="16" strokeWidth={2}/><line x1="16" y1="6" x2="6" y2="16" strokeWidth={2}/></svg>
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 p-3 overflow-y-auto bg-gray-50">
        <div className="flex flex-col gap-2">
          {messages.map((msg, idx) => (
            <div key={idx} className={
              "flex " +
              (msg.role === "user" ? "justify-end" : "justify-start")
            }>
              <div className={
                "px-3 py-2 max-w-[75%] whitespace-pre-line " +
                (msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "border border-gray-300 text-gray-800")
              }
              style={{ borderRadius: "10px" }}>
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        {error && (
          <div className="text-xs text-red-600 mt-2 text-center p-2 bg-red-50"
            style={{ borderRadius: "10px", border: "1px solid #fca5a5" }}>
            {error}
          </div>
        )}
      </div>
      
      {/* Input */}
      <form
        className="p-3 border-t flex gap-2"
        onSubmit={e => {
          e.preventDefault();
          if (!loading) handleSend();
        }}
      >
        <input
          className="flex-1 border px-3 py-2"
          type="text"
          placeholder={loading ? "Please wait..." : "Ask me anything..."}
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={loading}
          autoFocus
          style={{ borderRadius: "10px", background: "transparent"}}
        />
        <button
          className={`px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 ${loading || !input ? "opacity-60 cursor-not-allowed" : ""}`}
          disabled={loading || !input}
          type="submit"
          style={{ borderRadius: "10px" }}
        >Send</button>
      </form>
    </div>
  );
};

export default ChatBotPanel;
