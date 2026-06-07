import React, { useState, useMemo, useRef, useEffect } from "react";
import { useBackend } from "@/hooks/useBackend";
import {
  getAiMarketSummary,
  getEconomicEvents,
  getAiRecommendations,
  queryAiAnalyst,
} from "@/services/aiAnalyst";
import {
  Brain,
  Send,
  Sparkles,
  AlertCircle,
  Compass,
  Calendar,
  Award,
  Activity,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export function AiAnalystView() {
  const state = useBackend();
  const summary = useMemo(() => getAiMarketSummary(), [state]);
  const events = useMemo(() => getEconomicEvents(), []);
  const recommendations = useMemo(() => getAiRecommendations(), [state]);

  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Hello! I am your CodeAurora Quant AI assistant. I process live tickers, order depth, and macro events to generate quantitative suggestions. Ask me anything about BTC, XAU/USD, or your portfolio risk status.",
      timestamp: new Date().toISOString(),
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSendChat = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      sender: "user",
      text,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    // Generate simulated AI reply
    setTimeout(() => {
      const res = queryAiAnalyst(text);
      const aiReply: ChatMessage = {
        sender: "ai",
        text: res.response,
        timestamp: res.timestamp,
      };
      setMessages((prev) => [...prev, aiReply]);
    }, 500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary shrink-0" /> AI Market Analyst
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Quantitative intelligence engine and cognitive trade advisor
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-accent/40 rounded border border-border/40 px-2.5 py-1 text-[10px] font-mono text-muted-foreground select-none">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Active Coprocessor
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Market summaries and recommendations */}
        <div className="xl:col-span-2 space-y-6">
          {/* Executive summary and sentiment index */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-4">
            <div className="pb-2.5 border-b border-border/50">
              <h3 className="text-sm font-semibold text-foreground">Quantitative Overview</h3>
              <p className="text-muted-foreground text-xs mt-0.5">
                Automated technical summaries and macroeconomic reviews
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">{summary.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border/40">
              {/* Sentiment dial slider */}
              <div className="bg-accent/40 border border-border/30 rounded-lg p-3">
                <span className="text-[9px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                  Sentiment Index <Compass className="h-3.5 w-3.5 text-primary" />
                </span>
                <span className="block mt-1.5 font-semibold text-xs text-foreground">
                  {summary.sentimentLabel}
                </span>
                <div className="mt-2.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-background overflow-hidden border border-border/10">
                    <div
                      className="h-full bg-bull"
                      style={{ width: `${summary.sentimentIndex}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-foreground">
                    {summary.sentimentIndex}/100
                  </span>
                </div>
              </div>

              {/* News impact index */}
              <div className="bg-accent/40 border border-border/30 rounded-lg p-3">
                <span className="text-[9px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                  News Volatility <Activity className="h-3.5 w-3.5 text-primary" />
                </span>
                <span className="block mt-1.5 font-semibold text-xs text-foreground">
                  Medium Impact Factor
                </span>
                <div className="mt-2.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-background overflow-hidden border border-border/10">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${summary.newsImpactScore * 10}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-foreground">
                    {summary.newsImpactScore}/10
                  </span>
                </div>
              </div>

              {/* System risk index */}
              <div className="bg-accent/40 border border-border/30 rounded-lg p-3">
                <span className="text-[9px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                  System Stress <AlertCircle className="h-3.5 w-3.5 text-bear" />
                </span>
                <span className="block mt-1.5 font-semibold text-xs text-foreground">
                  {summary.systemRiskLevel}
                </span>
                <div className="mt-2.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-background overflow-hidden border border-border/10">
                    <div className="h-full bg-bull" style={{ width: "28%" }} />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-foreground">
                    28% Stress
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Recommendations cards */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 mb-4">
              AI Action Recommendations
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendations.map((rec, i) => (
                <div
                  key={i}
                  className="border border-border/60 rounded-xl p-4 bg-background/50 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-sm text-foreground block">{rec.asset}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          Confidence: {rec.confidence}%
                        </span>
                      </div>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-wide",
                          rec.action === "BUY"
                            ? "bg-bull/10 text-bull"
                            : rec.action === "SELL"
                              ? "bg-bear/10 text-bear"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {rec.action}
                      </span>
                    </div>

                    <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                      {rec.reasoning}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-border/40 grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div>
                      Limit Stop:{" "}
                      <span className="font-bold text-foreground">
                        ${rec.stopPrice.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      Target Value:{" "}
                      <span className="font-bold text-foreground">
                        ${rec.targetPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Economic Calendar events */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 mb-3 flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-primary" /> Economic Macro Calendar
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/60">
                  <tr>
                    <th className="py-2 px-1">Timestamp</th>
                    <th className="py-2 px-1">Macro Event Details</th>
                    <th className="py-2 px-1 text-center">Impact rating</th>
                    <th className="py-2 px-1 text-right">Previous</th>
                    <th className="py-2 px-1 text-right">Forecast</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-muted-foreground font-mono">
                  {events.map((e, idx) => (
                    <tr key={idx} className="hover:bg-accent/40 transition-colors">
                      <td className="py-2.5 px-1 font-sans font-medium">{e.time}</td>
                      <td className="py-2.5 px-1 text-foreground font-sans font-semibold">
                        {e.event}
                      </td>
                      <td className="py-2.5 px-1 text-center">
                        <span
                          className={cn(
                            "px-1.5 py-0.2 rounded text-[9px] font-bold font-sans",
                            e.impact === "HIGH"
                              ? "bg-bear/10 text-bear"
                              : e.impact === "MEDIUM"
                                ? "bg-primary/10 text-primary"
                                : "bg-muted text-muted-foreground",
                          )}
                        >
                          {e.impact}
                        </span>
                      </td>
                      <td className="py-2.5 px-1 text-right tabular">{e.previous}</td>
                      <td className="py-2.5 px-1 text-right tabular">{e.forecast}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Cognitive AI chat Terminal */}
        <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group flex flex-col h-[560px] justify-between relative overflow-hidden">
          <div className="flex flex-col h-full justify-between">
            {/* Header info */}
            <div className="pb-2.5 border-b border-border/50 mb-3 flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-primary shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-foreground">Cognitive Quant Terminal</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Prompt real-time database models
                </p>
              </div>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1 text-xs">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col max-w-[85%] rounded-lg p-3 relative",
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground ml-auto rounded-tr-none"
                      : "bg-accent/70 border border-border/40 text-foreground mr-auto rounded-tl-none",
                  )}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <span
                    className={cn(
                      "text-[8px] mt-1 text-right block font-mono",
                      msg.sender === "user"
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground",
                    )}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}
                  </span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick action prompts */}
            <div className="mt-3 pt-2.5 border-t border-border/40 space-y-1.5 text-[10px]">
              <span className="text-muted-foreground font-semibold block uppercase mb-1">
                Quick Query Suggestions
              </span>
              <div className="flex flex-wrap gap-1">
                <button
                  onClick={() => handleSendChat("Analyze BTC structure")}
                  className="rounded border border-border bg-background hover:bg-accent/70 px-2 py-1 transition-all text-foreground text-left flex items-center font-medium"
                >
                  BTC Outlook <ChevronRight className="h-3 w-3" />
                </button>
                <button
                  onClick={() => handleSendChat("Review Gold pivot resistance")}
                  className="rounded border border-border bg-background hover:bg-accent/70 px-2 py-1 transition-all text-foreground text-left flex items-center font-medium"
                >
                  Gold Pivot <ChevronRight className="h-3 w-3" />
                </button>
                <button
                  onClick={() => handleSendChat("Evaluate account risk limit")}
                  className="rounded border border-border bg-background hover:bg-accent/70 px-2 py-1 transition-all text-foreground text-left flex items-center font-medium"
                >
                  Risk Metrics <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Message input desk */}
            <div className="mt-3 pt-2.5 border-t border-border/40 flex gap-2">
              <input
                type="text"
                placeholder="Ask model analyst..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendChat(chatInput)}
                className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
              />
              <button
                onClick={() => handleSendChat(chatInput)}
                className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground p-2.5 transition-all shadow-sm shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
