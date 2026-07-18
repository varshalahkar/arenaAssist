import { useState, useRef, useEffect, useCallback } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { retrieveAnswer } from "../utils/retrievalEngine";
import {
  ArrowLeft,
  ArrowUpIcon,
  Paperclip,
  Languages,
  User,
  HelpCircle,
  Sparkles,
} from "lucide-react";

interface ChatProps {
  userType: "fan" | "volunteer";
  onBack: () => void;
}

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  translationInfo?: {
    isTranslation: boolean;
    targetLang?: string;
    originalQuestion?: string;
    originalAnswer?: string;
  };
}

interface AutoResizeProps {
  minHeight: number;
  maxHeight?: number;
}

function useAutoResizeTextarea({ minHeight, maxHeight }: AutoResizeProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const adjustHeight = useCallback(
    (reset?: boolean) => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      if (reset) {
        textarea.style.height = `${minHeight}px`;
        return;
      }
      textarea.style.height = `${minHeight}px`; // reset first
      const newHeight = Math.max(
        minHeight,
        Math.min(textarea.scrollHeight, maxHeight ?? Infinity)
      );
      textarea.style.height = `${newHeight}px`;
    },
    [minHeight, maxHeight]
  );
  useEffect(() => {
    if (textareaRef.current) textareaRef.current.style.height = `${minHeight}px`;
  }, [minHeight]);
  return { textareaRef, adjustHeight };
}

export default function Chat({ userType, onBack }: ChatProps) {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 48,
    maxHeight: 150,
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSend = (textToSend?: string) => {
    const queryText = textToSend || message;
    if (!queryText.trim()) return;

    const userMsgId = `user-${Date.now()}`;
    const botMsgId = `bot-${Date.now()}`;

    // Add user message
    const userMessage: Message = {
      id: userMsgId,
      sender: "user",
      text: queryText,
      timestamp: new Date(),
    };

    setChatHistory((prev) => [...prev, userMessage]);
    
    if (!textToSend) {
      setMessage("");
      adjustHeight(true);
    }

    // Simulate AI response delay
    setTimeout(() => {
      const response = retrieveAnswer(queryText, userType);
      
      const botMessage: Message = {
        id: botMsgId,
        sender: "bot",
        text: response.answer,
        timestamp: new Date(),
        translationInfo: response.isTranslation ? {
          isTranslation: true,
          targetLang: response.targetLang,
          originalQuestion: response.originalQuestion,
          originalAnswer: response.originalAnswer,
        } : undefined,
      };

      setChatHistory((prev) => [...prev, botMessage]);
    }, 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Quick Action Example Chips
  const exampleChips = userType === "volunteer"
    ? [
        { label: "Where is Gate 12?", query: "Where is Gate 12?" },
        { label: "Gate 12 kahan hai?", query: "Gate 12 kahan hai?" },
        { label: "¿Dónde está la Puerta 12?", query: "¿Dónde está la Puerta 12?" },
        { label: "translate bag policy to Spanish", query: "translate bag policy to Spanish" }
      ]
    : [
        { label: "Where is Gate 12?", query: "Where is Gate 12?" },
        { label: "Gate 12 kahan hai?", query: "Gate 12 kahan hai?" },
        { label: "¿Dónde está la Puerta 12?", query: "¿Dónde está la Puerta 12?" },
        { label: "What is the bag policy?", query: "What is the bag policy?" }
      ];

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center flex flex-col items-center select-none"
      style={{
        backgroundImage:
          "url('https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/ruixen_moon_2.png')",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Top Navbar / Header Controls */}
      <header className="w-full z-10 p-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={onBack}
          className="flex items-center gap-2 border-neutral-700 bg-black/40 text-neutral-300 hover:text-white hover:bg-neutral-800/80 rounded-full px-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit</span>
        </Button>

        {/* Mode Status Badge */}
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "px-3.5 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow-md",
              userType === "volunteer"
                ? "bg-blue-900/30 border-blue-600/50 text-blue-300"
                : "bg-emerald-900/30 border-emerald-600/50 text-emerald-300"
            )}
          >
            <span className={cn("w-2 h-2 rounded-full", userType === "volunteer" ? "bg-blue-400 animate-pulse" : "bg-emerald-400 animate-pulse")} />
            {userType === "volunteer" ? "Volunteer Co-Pilot Mode" : "Fan Assistant Mode"}
          </div>
        </div>
      </header>

      {/* Main Chat Screen Area */}
      <div className="flex-1 w-full max-w-3xl flex flex-col overflow-hidden relative z-10 px-4">
        
        {chatHistory.length === 0 ? (
          /* Empty Chat state - Centered branding */
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
            {/* ArenaAssist Logo */}
            <div className="mb-6 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]">
              <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M12 48 C12 22 52 22 52 48" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 2" />
                <path d="M32 10 L14 50 H24 L32 30 L40 50 H50 Z" fill="white" />
                <circle cx="32" cy="41" r="5.5" fill="black" stroke="white" strokeWidth="1.5" />
                <path d="M32 35.5 V46.5 M26.5 41 H37.5" stroke="white" strokeWidth="1" />
              </svg>
            </div>
            
            <h1 className="text-4xl font-semibold text-white drop-shadow-sm tracking-tight mb-3">
              ArenaAssist
            </h1>
            <p className="max-w-md text-sm text-neutral-300 leading-relaxed px-4">
              Your AI companion for FIFA World Cup 2026 — helping fans, volunteers, and organizers navigate every matchday seamlessly.
            </p>
          </div>
        ) : (
          /* Active Chat state - Scrollable Message History */
          <div className="flex-1 overflow-y-auto py-6 space-y-4 pr-1 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
            {chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex w-full items-start gap-2",
                  msg.sender === "user" ? "justify-end" : "justify-start"
                )}
              >
                {msg.sender === "bot" && (
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                  </div>
                )}
                
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm shadow-lg backdrop-blur-md max-w-[80%] leading-relaxed flex flex-col gap-1.5",
                    msg.sender === "user"
                      ? "bg-white/10 border border-white/20 text-white rounded-tr-none"
                      : "bg-black/60 border border-neutral-800 text-neutral-100 rounded-tl-none"
                  )}
                >
                  {/* Translation Header Badge if result of Volunteer Translate */}
                  {msg.translationInfo?.isTranslation && (
                    <div className="flex items-center gap-1.5 text-xs text-blue-400 font-medium pb-1 border-b border-neutral-800 mb-1">
                      <Languages className="w-3.5 h-3.5" />
                      <span>Co-Pilot translation to {msg.translationInfo.targetLang === "es" ? "Spanish" : msg.translationInfo.targetLang === "hi" ? "Hindi" : "English"}</span>
                    </div>
                  )}

                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Show original English details in Volunteer mode */}
                  {msg.translationInfo?.isTranslation && (
                    <div className="mt-2 text-xs text-neutral-400 bg-neutral-900/40 p-2 rounded-lg border border-neutral-800/50 flex flex-col gap-1">
                      <div className="font-semibold text-neutral-300">Original Q: {msg.translationInfo.originalQuestion}</div>
                      <div>Original A: {msg.translationInfo.originalAnswer}</div>
                    </div>
                  )}

                  <span className="text-[10px] text-neutral-500 self-end mt-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>

                {msg.sender === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-neutral-300" />
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        )}

        {/* Input Box Section */}
        <div className="w-full mb-6">
          {/* Quick Action Example Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-2 scrollbar-none justify-start md:justify-center">
            {exampleChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip.query)}
                className="shrink-0 flex items-center gap-1.5 rounded-full border border-neutral-800 bg-black/40 hover:bg-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white px-3.5 py-1.5 text-xs transition-all duration-200 shadow-sm"
              >
                {chip.query.includes("translate") ? (
                  <Languages className="w-3 h-3 text-blue-400" />
                ) : (
                  <HelpCircle className="w-3 h-3 text-neutral-400" />
                )}
                <span>{chip.label}</span>
              </button>
            ))}
          </div>

          {/* Form input field */}
          <div className="relative bg-black/60 backdrop-blur-md rounded-xl border border-neutral-700 shadow-2xl">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                adjustHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder={userType === "volunteer" ? "Ask something or translate policy..." : "Ask ArenaAssist about stadiums, rules..."}
              className={cn(
                "w-full px-4 py-3 resize-none border-none",
                "bg-transparent text-white text-sm focus:outline-none focus:ring-0",
                "focus-visible:ring-0 focus-visible:ring-offset-0",
                "placeholder:text-neutral-500 min-h-[48px]"
              )}
              style={{ overflow: "hidden" }}
            />
            {/* Footer Buttons */}
            <div className="flex items-center justify-between p-2 border-t border-neutral-800/80">
              <Button
                variant="ghost"
                size="icon"
                type="button"
                className="text-neutral-400 hover:text-white hover:bg-neutral-800/50"
              >
                <Paperclip className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => handleSend()}
                  disabled={!message.trim()}
                  className={cn(
                    "flex items-center justify-center p-2 rounded-lg transition-all duration-200",
                    message.trim()
                      ? "bg-white text-black hover:bg-neutral-200 cursor-pointer shadow-md"
                      : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                  )}
                >
                  <ArrowUpIcon className="w-4 h-4" />
                  <span className="sr-only">Send</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
