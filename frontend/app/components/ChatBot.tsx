"use client";

import { useState } from "react";
import axios from "axios";

type Message = {
  sender: "user" | "ai";
  text: string;
};

export default function ChatBot({ text }: { text?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Start with a default message
  const [messages, setMessages] = useState<Message[]>([
    { sender: "ai", text: "Hi! I am EcoVision AI. Ask me anything about waste, recycling, or the environment!" }
  ]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // 1. Add user message to screen
    const newMessages: Message[] = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      // 2. Send to your FastAPI backend
      const response = await axios.post("http://127.0.0.1:8000/chat", {
        message: input
      });

      // 3. Add AI reply to screen
      setMessages([...newMessages, { sender: "ai", text: response.data.reply }]);
    } catch (error) {
      setMessages([...newMessages, { sender: "ai", text: "Sorry, I am having trouble connecting to the server." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 rounded-full shadow-2xl text-2xl flex items-center justify-center animate-bounce hover:animate-none transition-all"
        >
          💬
        </button>
      )}

      {/* Interactive Chat Window */}
      {isOpen && (
        <div className="w-80 md:w-96 h-[450px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          
          <div className="bg-emerald-500 p-4 text-white flex justify-between items-center shadow-md z-10">
            <h3 className="font-bold flex items-center gap-2">🌍 EcoVision Chat</h3>
            <button onClick={() => setIsOpen(false)} className="text-xl hover:text-gray-200 transition-colors">
              ✖
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 flex flex-col bg-gray-50 dark:bg-gray-950">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  msg.sender === "user"
                    ? "bg-emerald-500 text-white self-end rounded-tr-sm"
                    : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 self-start text-gray-800 dark:text-gray-200 rounded-tl-sm"
                }`}
              >
                <div style={{ whiteSpace: "pre-wrap" }}>{msg.text}</div>
              </div>
            ))}
            {isLoading && (
              <div className="text-xs text-gray-500 self-start animate-pulse flex items-center gap-2 bg-white dark:bg-gray-800 p-2 rounded-xl border border-gray-100 dark:border-gray-700">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              </div>
            )}
          </div>

          <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your question..."
              className="flex-1 bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-emerald-500 rounded-xl px-4 py-2 outline-none text-sm text-foreground transition-all"
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="bg-emerald-500 text-white w-10 h-10 rounded-xl hover:bg-emerald-600 disabled:opacity-50 transition-all flex items-center justify-center"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}