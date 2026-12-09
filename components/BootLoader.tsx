"use client";
import React, { memo, useEffect, useState, useRef } from "react";
import { Terminal, Cpu } from "lucide-react";

interface BootLoaderProps {
  onBootComplete: () => void;
  enabled: boolean;
}

const BOOT_STEPS = [
  "BOOTING ANTIGRAVITY ENGINE v2.6...",
  "SPAWNING 12 AUTONOMOUS AGENTS (SCOUT, LAYOUT, TYPESET, MOTION, QA...)",
  "LOCATING [data-build] DOM TARGETS & TOPOLOGY...",
  "DISPATCHING WORKERS TO VIEWPORT CHANNELS...",
  "READY. COMMENCING REAL-TIME ASSEMBLY.",
] as const;

const MAX_STEP_INDEX = BOOT_STEPS.length - 1;
const SAFETY_TIMEOUT_MS = 950;
const BOOT_INTERVAL_MS = 130;
const FINISH_DELAY_MS = 120;
const PROGRESS_INCREMENT = 25;

const BOOT_HEADER = (
  <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-4">
    <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
      <Terminal className="w-4 h-4 text-[#ff3b2f]" />
      <span className="font-semibold tracking-wider">SYSTEM INITIALIZATION</span>
    </div>
    <div className="flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      <span className="font-mono text-[10px] text-zinc-500 uppercase">SYS_OK</span>
    </div>
  </div>
);

const PROGRESS_LABEL = (
  <span className="flex items-center gap-1">
    <Cpu className="w-3 h-3 text-[#ff3b2f]" />
    <span>ORCHESTRATING RUNTIME</span>
  </span>
);

const PROMPT_CARET = <span className="text-[#ff3b2f] select-none">&gt;</span>;

const STEP_LOG_STAGES = BOOT_STEPS.map((_, activeIdx) => (
  <div className="space-y-2 mb-5 font-mono text-xs">
    {BOOT_STEPS.slice(0, activeIdx + 1).map((step, idx) => (
      <div
        key={step}
        className={`flex items-start gap-2 ${
          idx === activeIdx ? "text-zinc-200" : "text-zinc-500"
        }`}
      >
        {PROMPT_CARET}
        <span className="leading-tight">{step}</span>
      </div>
    ))}
  </div>
));

const BootLoader = memo(function BootLoader({ onBootComplete, enabled }: BootLoaderProps) {
  const [visible, setVisible] = useState(enabled);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);
  const onBootCompleteRef = useRef(onBootComplete);
  onBootCompleteRef.current = onBootComplete;

  const stepIndex = Math.min(
    MAX_STEP_INDEX,
    Math.floor((progress / 100) * MAX_STEP_INDEX)
  );

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      setVisible(false);
      onBootCompleteRef.current();
    };

    if (!enabled) {
      setVisible(false);
      finish();
      return;
    }
    if (completedRef.current) return;

    let currentProgress = 0;
    let finishTimeout: ReturnType<typeof setTimeout> | null = null;

    // Hard ceiling safety timeout: Never exceed 950ms under any circumstances
    const safetyTimeout = setTimeout(finish, SAFETY_TIMEOUT_MS);
    const interval = setInterval(() => {
      if (currentProgress >= 100) {
        clearInterval(interval);
        finishTimeout = setTimeout(finish, FINISH_DELAY_MS);
        return;
      }
      currentProgress += PROGRESS_INCREMENT;
      setProgress(currentProgress);
    }, BOOT_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
      if (finishTimeout !== null) clearTimeout(finishTimeout);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div className="boot-loader is-active fixed inset-0 z-50 flex items-center justify-center bg-[#09090b] px-4 select-none">
      <div className="w-full max-w-md border border-zinc-800 bg-zinc-950/90 p-5 shadow-2xl backdrop-blur-md rounded-lg">
        {BOOT_HEADER}
        {STEP_LOG_STAGES[stepIndex]}
        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
            {PROGRESS_LABEL}
            <span className="text-zinc-200 font-bold">{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
            <div
              className="h-full bg-[#ff3b2f] transition-[width] duration-100 ease-out shadow-[0_0_8px_#ff3b2f]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
});

export default BootLoader;
