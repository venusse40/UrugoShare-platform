"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Search, Home } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";
import { conversations as initialConvs } from "@/data/siteData";

function timeLabel(str: string) {
  const d = new Date(str);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessagesPage() {
  const [convs, setConvs] = useState(initialConvs);
  const [activeId, setActiveId] = useState(initialConvs[0]?.id ?? "");
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  const active = convs.find((c) => c.id === activeId);
  const filtered = convs.filter((c) =>
    c.participantName.toLowerCase().includes(query.toLowerCase())
  );

  const send = () => {
    if (!input.trim() || !activeId) return;
    setConvs((prev) =>
      prev.map((c) =>
        c.id !== activeId ? c : {
          ...c,
          unreadCount: 0,
          lastMessage: input,
          lastMessageAt: new Date().toISOString(),
          messages: [...c.messages, {
            id: `m-${Date.now()}`,
            senderId: "user",
            senderName: "Me",
            senderAvatar: "",
            text: input,
            createdAt: new Date().toISOString(),
            read: true,
          }],
        }
      )
    );
    setInput("");
  };

  return (
    <main>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-8">
        <h1 className="text-2xl font-bold text-urugo-ink dark:text-white mb-6">Messages</h1>

        <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border overflow-hidden" style={{ height: "70vh" }}>
          <div className="flex h-full">
            {/* Conversation list */}
            <div className="w-80 border-r border-urugo-teal-100 dark:border-urugo-dark-border flex flex-col shrink-0">
              <div className="p-4 border-b border-urugo-teal-100 dark:border-urugo-dark-border">
                <div className="relative">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-urugo-ink/30 dark:text-white/30 pointer-events-none" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search conversations…"
                    className="w-full bg-urugo-cloud dark:bg-urugo-dark-bg rounded-xl pl-9 pr-4 py-2 text-sm text-urugo-ink dark:text-white placeholder:text-urugo-ink/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {filtered.length === 0 ? (
                  <p className="text-center text-sm text-urugo-ink/50 dark:text-white/40 py-8">No conversations</p>
                ) : (
                  filtered.map((c) => (
                    <button key={c.id} onClick={() => setActiveId(c.id)}
                      className={`w-full flex items-start gap-3 px-4 py-3.5 border-b border-urugo-teal-50 dark:border-urugo-dark-border transition-colors text-left ${
                        c.id === activeId
                          ? "bg-urugo-teal-50 dark:bg-urugo-teal-900/20"
                          : "hover:bg-urugo-cloud dark:hover:bg-urugo-dark-bg"
                      }`}>
                      <Avatar src={c.participantAvatar} alt={c.participantName} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-urugo-ink dark:text-white truncate">{c.participantName}</p>
                          <span className="text-xs text-urugo-ink/40 dark:text-white/30 shrink-0 ml-2">{timeLabel(c.lastMessageAt)}</span>
                        </div>
                        <p className="text-xs text-urugo-ink/50 dark:text-white/50 truncate mt-0.5">{c.lastMessage}</p>
                        {c.propertyTitle && (
                          <p className="text-xs text-urugo-amber-600 flex items-center gap-1 mt-0.5 truncate">
                            <Home size={10} /> {c.propertyTitle}
                          </p>
                        )}
                      </div>
                      {c.unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-urugo-amber-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {c.unreadCount}
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat area */}
            {active ? (
              <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-urugo-teal-100 dark:border-urugo-dark-border">
                  <Avatar src={active.participantAvatar} alt={active.participantName} size="md" />
                  <div>
                    <p className="font-semibold text-urugo-ink dark:text-white text-sm">{active.participantName}</p>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50 capitalize">{active.participantRole}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {active.messages.map((m) => {
                    const isMe = m.senderId === "user";
                    return (
                      <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-2 ${isMe ? "flex-row-reverse" : ""}`}>
                        {!isMe && <Avatar src={m.senderAvatar} alt={m.senderName} size="sm" />}
                        <div className={`max-w-xs rounded-2xl px-4 py-2.5 text-sm ${
                          isMe
                            ? "bg-urugo-teal-700 text-white rounded-tr-sm"
                            : "bg-urugo-cloud dark:bg-urugo-dark-bg text-urugo-ink dark:text-white rounded-tl-sm"
                        }`}>
                          {m.text}
                          <p className={`text-xs mt-1 ${isMe ? "text-white/50" : "text-urugo-ink/40 dark:text-white/30"}`}>
                            {timeLabel(m.createdAt)}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Input */}
                <div className="px-5 py-4 border-t border-urugo-teal-100 dark:border-urugo-dark-border">
                  <div className="flex gap-2">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && send()}
                      placeholder="Type a message…"
                      className="flex-1 bg-urugo-cloud dark:bg-urugo-dark-bg rounded-full px-5 py-3 text-sm text-urugo-ink dark:text-white placeholder:text-urugo-ink/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
                    />
                    <button onClick={send}
                      disabled={!input.trim()}
                      className="w-11 h-11 rounded-full bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white flex items-center justify-center transition-colors disabled:opacity-40 disabled:pointer-events-none">
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-urugo-ink/40 dark:text-white/30 text-sm">
                Select a conversation
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
