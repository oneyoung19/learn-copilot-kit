"use client";

import { ProverbsCard } from "@/components/proverbs";
import { WeatherCard } from "@/components/weather";
import { MoonCard } from "@/components/moon";
import { AgentState } from "@/lib/types";
import {
  useAgent,
  useFrontendTool,
  useHumanInTheLoop,
  useConfigureSuggestions,
  CopilotChat,
  CopilotSidebar,
  CopilotPopup
} from "@copilotkit/react-core/v2";
import { useState } from "react";
import { z } from "zod";

export default function CopilotKitPage() {
  const [themeColor, setThemeColor] = useState("#6366f1");

  // 🪁 Frontend Actions: https://docs.copilotkit.ai/mastra/frontend-actions
  useFrontendTool({
    name: "setThemeColor",
    parameters: z.object({
      themeColor: z.string().describe("The theme color to set. Make sure to pick nice colors."),
    }),
    async handler({ themeColor }) {
      setThemeColor(themeColor);
    },
    render: ({ args, status }) => (
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, background: "#f5f5f5" }}>
        <div style={{ width: 20, height: 20, borderRadius: 4, background: args.themeColor ?? "#ccc" }} />
        <span style={{ fontSize: 13 }}>
          {status === "complete" ? `主题已设置为 ${args.themeColor}` : `正在设置主题色…`}
        </span>
      </div>
    ),
  });

  return (
    <main
      style={
        { "--copilot-kit-primary-color": themeColor } as React.CSSProperties
      }
    >
      {/* <CopilotChat
        labels={{
          modalHeaderTitle: "Popup Assistant",
          welcomeMessageText: "👋 Hi, there! You're chatting with an agent.",
        }}
      /> */}
      <CopilotSidebar
        labels={{
          modalHeaderTitle: "Popup Assistant",
          welcomeMessageText: "👋 Hi, there! You're chatting with an agent.",
        }}
      />
      {/* <CopilotPopup
        labels={{
          modalHeaderTitle: "Popup Assistant",
          welcomeMessageText: "👋 Hi, there! You're chatting with an agent.",
        }}
      /> */}
      <YourMainContent themeColor={themeColor} />
    </main>
  );
}

function YourMainContent({ themeColor }: { themeColor: string }) {
  // 🪁 Shared State: https://docs.copilotkit.ai/mastra/shared-state/in-app-agent-read
  const { agent } = useAgent({ agentId: "weatherAgent" });
  const state = (agent.state as AgentState) ?? { proverbs: [] };
  const setState = (newState: AgentState) => agent.setState(newState);

  //🪁 Generative UI: https://docs.copilotkit.ai/mastra/generative-ui/tool-based
  useFrontendTool(
    {
      name: "weatherTool",
      description: "Get the weather for a given location.",
      available: false,
      parameters: z.object({
        location: z.string().describe("City name"),
      }),
      render: ({ args }) => {
        return <WeatherCard location={args.location ?? ""} themeColor={themeColor} />;
      },
    },
    [themeColor],
  );

  // 🪁 Human In the Loop: https://docs.copilotkit.ai/mastra/human-in-the-loop
  useHumanInTheLoop(
    {
      name: "go_to_moon",
      description: "Go to the moon on request.",
      render: ({ respond, status }) => {
        return (
          <MoonCard themeColor={themeColor} status={status} respond={respond} />
        );
      },
    },
    [themeColor],
  );

  // 🪁 Suggestions
  useConfigureSuggestions({
    available: "before-first-message",
    suggestions: [
      { title: "Generative UI", message: "Get the weather in San Francisco." },
      { title: "Frontend Tools", message: "Set the theme to green." },
      { title: "Human In the Loop", message: "Please go to the moon." },
      { title: "Write Agent State", message: "Add a proverb about AI." },
      { title: "Read Agent State", message: "What are the proverbs?" },
    ],
  });

  return (
    <div
      style={{ backgroundColor: themeColor }}
      className="h-screen flex justify-center items-center flex-col transition-colors duration-300"
    >
      <ProverbsCard state={state} setState={setState} />
    </div>
  );
}
