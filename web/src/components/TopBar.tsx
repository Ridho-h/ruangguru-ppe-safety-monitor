"use client";

import {
  Camera,
  ClipboardList,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Video,
} from "lucide-react";
import type { StreamSourceMode } from "@/lib/types";

export type ActivePageTab = "monitor" | "logs";

interface TopBarProps {
  activeTab: ActivePageTab;
  onChangeTab: (tab: ActivePageTab) => void;
  totalLoggedIncidents: number;
  sourceMode: StreamSourceMode;
  isPaused: boolean;
  onChangeSource: (mode: StreamSourceMode) => void;
  onFlipCamera: () => void;
  onTogglePause: () => void;
}

export function TopBar({
  activeTab,
  onChangeTab,
  totalLoggedIncidents,
  sourceMode,
  isPaused,
  onChangeSource,
  onFlipCamera,
  onTogglePause,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand Title + Page Navigation */}
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onChangeTab("monitor")}
            className="py-3 text-left transition-opacity hover:opacity-80"
          >
            <h1 className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
              Workplace Safety (K3) PPE Monitor
            </h1>
            <p className="text-[11px] text-slate-500">
              Deteksi kepatuhan APD real-time · YOLOv8n ONNX
            </p>
          </button>

          <nav
            aria-label="Navigasi Halaman K3"
            className="flex items-stretch gap-1 self-stretch"
          >
            <button
              type="button"
              onClick={() => onChangeTab("monitor")}
              className={`relative inline-flex items-center gap-1.5 px-3 py-3.5 text-xs font-medium transition-colors ${
                activeTab === "monitor"
                  ? "text-teal-800"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Radio
                className={`h-3.5 w-3.5 ${
                  activeTab === "monitor" ? "text-teal-700" : "text-slate-400"
                }`}
              />
              Pemantauan Live
              {activeTab === "monitor" && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-t bg-teal-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onChangeTab("logs")}
              className={`relative inline-flex items-center gap-1.5 px-3 py-3.5 text-xs font-medium transition-colors ${
                activeTab === "logs"
                  ? "text-teal-800"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ClipboardList
                className={`h-3.5 w-3.5 ${
                  activeTab === "logs" ? "text-teal-700" : "text-slate-400"
                }`}
              />
              Log Pelanggaran
              {totalLoggedIncidents > 0 && (
                <span
                  className={`ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                    activeTab === "logs"
                      ? "bg-teal-50 text-teal-800"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {totalLoggedIncidents}
                </span>
              )}
              {activeTab === "logs" && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-t bg-teal-700" />
              )}
            </button>
          </nav>
        </div>

        {/* Right: Stream Controls */}
        <div className="flex flex-wrap items-center gap-2 py-2">
          <div className="inline-flex rounded-md border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => onChangeSource("cctv")}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-700 ${
                sourceMode === "cctv"
                  ? "bg-teal-700 text-white"
                  : "text-slate-700 hover:bg-slate-200/70"
              }`}
            >
              <Video className="h-3.5 w-3.5" />
              Live CCTV
            </button>
            <button
              type="button"
              onClick={() => onChangeSource("webcam")}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-700 ${
                sourceMode === "webcam"
                  ? "bg-teal-700 text-white"
                  : "text-slate-700 hover:bg-slate-200/70"
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              Live Webcam
            </button>
          </div>

          {sourceMode === "webcam" && (
            <button
              type="button"
              onClick={onFlipCamera}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5 text-slate-600" />
              Ganti Kamera
            </button>
          )}

          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-teal-700" />
                Lanjutkan
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-slate-600" />
                Jeda Stream
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
