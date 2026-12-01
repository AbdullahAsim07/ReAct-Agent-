
"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  Circle,
  Globe,
  Calculator,
  Clock3,
  Wrench,
} from "lucide-react";

const tools = [
  {
    name: "Web Search",
    description: "Search the internet",
    icon: Globe,
    status: "Available",
  },
  {
    name: "Calculator",
    description: "Perform calculations",
    icon: Calculator,
    status: "Available",
  },
];

const activities = [
  {
    title: "Agent initialized",
    description: "Ready to receive instructions",
    time: "Just now",
    completed: true,
  },
  {
    title: "Tools registered",
    description: "Web Search and Calculator",
    time: "Ready",
    completed: true,
  },
  {
    title: "Waiting for task",
    description: "No active execution",
    time: "Pending",
    completed: false,
  },
];

export default function AgentPanel() {
  return (
    <aside className="flex h-full flex-col gap-6 overflow-y-auto border-l border-white/[0.08] bg-[#090b14] p-5">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Activity size={17} className="text-blue-400" />
          <h2 className="text-sm font-semibold text-white">
            Agent Monitor
          </h2>
        </div>
        <p className="text-xs text-gray-500">
          Monitor your agent's execution
        </p>
      </div>

      {/* Agent Status */}
      <div className="rounded-2xl border border-blue-400/20 bg-blue-500/[0.07] p-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs text-gray-400">Agent Status</span>
          <span className="flex items-center gap-1.5 text-xs text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Online
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <BrainCircuit size={23} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">
              ReAct Agent
            </h3>
            <p className="text-xs text-gray-500">
              Groq · GPT-OSS-120B
            </p>
          </div>
        </div>
      </div>

      {/* Tools */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <Wrench size={15} className="text-purple-400" />
          <h3 className="text-xs font-semibold text-gray-300">
            Available Tools
          </h3>
          <span className="ml-auto rounded-md bg-white/[0.06] px-2 py-1 text-[10px] text-gray-400">
            {tools.length} Tools
          </span>
        </div>

        <div className="space-y-2">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <div
                key={tool.name}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
              >
                <div className="rounded-lg bg-purple-500/10 p-2 text-purple-400">
                  <Icon size={16} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-200">
                    {tool.name}
                  </p>
                  <p className="text-[10px] text-gray-500">
                    {tool.description}
                  </p>
                </div>

                <span className="text-[10px] text-emerald-400">
                  {tool.status}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Clock3 size={15} className="text-blue-400" />
          <h3 className="text-xs font-semibold text-gray-300">
            Agent Activity
          </h3>
        </div>

        <div className="space-y-4">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-3"
            >
              <div className="flex flex-col items-center">
                {activity.completed ? (
                  <CheckCircle2
                    size={16}
                    className="text-emerald-400"
                  />
                ) : (
                  <Circle size={16} className="text-gray-600" />
                )}

                {index !== activities.length - 1 && (
                  <div className="mt-2 h-7 w-px bg-white/10" />
                )}
              </div>

              <div className="flex-1 pb-1">
                <p className="text-xs font-medium text-gray-300">
                  {activity.title}
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  {activity.description}
                </p>
                <p className="mt-1 text-[10px] text-gray-600">
                  {activity.time}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="mt-auto rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
        <p className="text-[10px] text-gray-500">
          Execution details will appear here when the agent runs a task.
        </p>
      </div>
    </aside>
  );
}
