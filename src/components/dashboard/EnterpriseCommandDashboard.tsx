"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/context/LocaleProvider";
import { cn } from "@/lib/utils";
import {
  CHART_POINTS,
  METRIC_WIDTHS,
  WORKFLOW_PROGRESS,
  type DashboardView,
} from "./mockData";

interface EnterpriseCommandDashboardProps {
  initialView?: DashboardView;
  className?: string;
  interactive?: boolean;
}

function ChartArea() {
  const max = Math.max(...CHART_POINTS);
  const w = 480;
  const h = 100;
  const step = w / (CHART_POINTS.length - 1);
  const points = CHART_POINTS.map(
    (v, i) => `${i * step},${h - (v / max) * h}`
  ).join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B98A2D" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#B98A2D" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${points} ${w},${h}`} fill="url(#chartFill)" />
      <polyline
        points={points}
        fill="none"
        stroke="#B98A2D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EnterpriseCommandDashboard({
  initialView = "command",
  className,
  interactive = true,
}: EnterpriseCommandDashboardProps) {
  const { t } = useLocale();
  const d = t.dashboard;
  const [activeView, setActiveView] = useState<DashboardView>(initialView);
  const [activeNav, setActiveNav] = useState<string>(initialView);

  const handleNav = (id: string) => {
    if (!interactive) return;
    setActiveNav(id);
    if (id === "governance" || id === "workflow" || id === "command") {
      setActiveView(id);
    }
  };

  const viewTitles = {
    command: d.views.command,
    governance: d.views.governance,
    workflow: d.views.workflow,
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-white/10 bg-[#0E2A47] shadow-[0_40px_80px_-20px_rgba(5,17,31,0.9)]",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />

      <div className="flex min-h-[420px]">
        <aside className="hidden w-[180px] shrink-0 flex-col border-r border-white/8 bg-[#071B34] sm:flex">
          <div className="border-b border-white/8 px-4 py-4">
            <p className="font-display text-sm font-medium text-white">
              {t.common.brand}
            </p>
            <p className="font-sans text-[9px] tracking-wider text-muted uppercase">
              {d.brandSub}
            </p>
          </div>
          <nav className="flex-1 p-2">
            {d.sidebar.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={cn(
                  "mb-0.5 flex w-full items-center px-3 py-2 text-left font-sans text-[11px] transition-colors",
                  activeNav === item.id
                    ? "bg-gold/10 text-gold"
                    : "text-muted hover:bg-white/4 hover:text-white"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="border-t border-white/8 p-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
              <span className="font-sans text-[9px] text-muted">{d.systemsLive}</span>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-3 sm:px-5">
            <div>
              <p className="font-sans text-[9px] tracking-[0.15em] text-gold uppercase">
                {d.intelligenceLayer}
              </p>
              <p className="font-display text-base font-medium text-white sm:text-lg">
                {viewTitles[activeView]}
              </p>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="font-sans text-[10px] text-muted">{d.globalUtc}</span>
              <div className="h-6 w-px bg-white/10" />
              <span className="font-sans text-[10px] text-gold">{d.executiveView}</span>
            </div>
          </div>

          <div className="p-4 sm:p-5">
            {activeView === "command" && (
              <>
                <div className="grid grid-cols-4 gap-3">
                  {d.metrics.map((m, i) => (
                    <div
                      key={m.label}
                      className="border border-white/6 bg-[#05111F]/60 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-sans text-[10px] leading-tight text-muted">
                          {m.label}
                        </p>
                        <span className="shrink-0 font-sans text-[9px] text-gold">
                          {m.trend}
                        </span>
                      </div>
                      <p className="mt-2 font-display text-lg font-medium text-white">
                        {m.value}
                      </p>
                      <div className="mt-2 h-px w-full bg-white/8">
                        <div
                          className="h-full bg-linear-to-r from-gold/50 to-gold"
                          style={{ width: `${METRIC_WIDTHS[i]}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-5 gap-3">
                  <div className="col-span-3 border border-white/6 bg-[#05111F]/40 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="font-sans text-[10px] tracking-wider text-muted uppercase">
                        {d.chartTitle}
                      </p>
                      <span className="font-sans text-[10px] text-gold">{d.chartTrend}</span>
                    </div>
                    <div className="h-24">
                      <ChartArea />
                    </div>
                    <div className="mt-2 flex justify-between font-sans text-[9px] text-muted/60">
                      {d.months.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-2 border border-white/6 bg-[#05111F]/40 p-4">
                    <p className="mb-3 font-sans text-[10px] tracking-wider text-muted uppercase">
                      {d.activityTitle}
                    </p>
                    <div className="space-y-2.5">
                      {d.activity.map((item) => (
                        <div
                          key={item.event}
                          className="flex items-start justify-between gap-2 border-b border-white/4 pb-2 last:border-0 last:pb-0"
                        >
                          <div>
                            <p className="font-sans text-[10px] text-white/90">{item.event}</p>
                            <p className="font-sans text-[9px] text-muted">{item.time}</p>
                          </div>
                          <span className="shrink-0 font-sans text-[9px] text-gold">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeView === "governance" && (
              <div className="grid grid-cols-2 gap-3">
                {d.governance.map((item) => (
                  <div
                    key={item.label}
                    className="border border-gold/15 bg-[#05111F]/50 p-5"
                  >
                    <p className="font-sans text-[10px] tracking-wider text-muted uppercase">
                      {item.label}
                    </p>
                    <p className="mt-2 font-display text-2xl font-medium text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 font-sans text-[10px] text-gold/80">{item.detail}</p>
                  </div>
                ))}
                <div className="col-span-2 border border-white/6 bg-[#05111F]/40 p-4">
                  <p className="font-sans text-[10px] tracking-wider text-muted uppercase">
                    {d.complianceTimeline}
                  </p>
                  <div className="mt-4 flex items-center gap-1">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-1 flex-1"
                        style={{
                          backgroundColor:
                            i < 10
                              ? `rgba(200, 169, 107, ${0.3 + i * 0.07})`
                              : "rgba(255,255,255,0.08)",
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-3 font-sans text-[10px] text-muted">{d.complianceNote}</p>
                </div>
              </div>
            )}

            {activeView === "workflow" && (
              <div className="space-y-4">
                {d.workflowStages.map((stage, i) => (
                  <div key={stage.name} className="flex items-center gap-4">
                    <span className="w-16 shrink-0 font-sans text-[10px] text-muted">
                      {stage.name}
                    </span>
                    <div className="relative h-8 flex-1 border border-white/6 bg-[#05111F]/40">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-linear-to-r from-gold/20 to-gold/60"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${WORKFLOW_PROGRESS[i]}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.8 }}
                      />
                      <span className="absolute inset-y-0 right-3 flex items-center font-sans text-[10px] text-white">
                        {WORKFLOW_PROGRESS[i]}%
                      </span>
                    </div>
                  </div>
                ))}
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/8 pt-4">
                  {d.workflowStats.map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="font-display text-xl font-medium text-white">{s.value}</p>
                      <p className="mt-1 font-sans text-[9px] text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
