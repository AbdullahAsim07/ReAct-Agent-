
"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Plus,
  MessageSquare,
  Search,
  Wrench,
  Settings,
  PanelLeftClose,
  Sparkles,
} from "lucide-react";

const conversations = [
  "Research latest AI trends",
  "Explain LangGraph agents",
  "Python multiplication tool",
];

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="flex h-screen w-[260px] flex-col border-r border-white/[0.07] bg-[#090c18] p-5"
    >
      <div className="mb-9 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-2.5">
            <Bot size={23} className="text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-white">ReAct AI</h2>
            <p className="text-xs text-slate-500">Intelligent Agent</p>
          </div>
        </div>
        <PanelLeftClose size={18} className="text-slate-500" />
      </div>

      <button className="mb-7 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 text-sm font-medium text-white transition hover:opacity-90">
        <Plus size={18} />
        New Chat
      </button>

      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <MessageSquare size={14} />
        Recent Conversations
      </div>

      <div className="flex-1 space-y-2">
        {conversations.map((item, index) => (
          <button
            key={index}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-slate-400 transition hover:bg-white/[0.05] hover:text-white"
          >
            <MessageSquare size={16} />
            <span className="truncate">{item}</span>
          </button>
        ))}
      </div>

      <div className="mb-5 rounded-xl border border-blue-500/20 bg-blue-500/[0.07] p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-300">
          <Sparkles size={16} />
          Agent Status
        </div>
        <p className="text-xs text-slate-400">Ready to assist you</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-400">Online</span>
        </div>
      </div>

      <div className="space-y-2 border-t border-white/[0.07] pt-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/[0.05]">
          <Search size={17} /> Search
        </button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/[0.05]">
          <Wrench size={17} /> Tools
        </button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/[0.05]">
          <Settings size={17} /> Settings
        </button>
      </div>
    </motion.aside>
  );
}
