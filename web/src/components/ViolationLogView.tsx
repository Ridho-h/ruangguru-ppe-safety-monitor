"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ClipboardCheck,
  Download,
  Filter,
  Maximize2,
  Trash2,
  X,
} from "lucide-react";
import type { ViolationLogEntry } from "@/lib/types";

interface ViolationLogViewProps {
  logs: ViolationLogEntry[];
  isPaused: boolean;
  onClearLogs: () => void;
  onExportCsv: (entries: ViolationLogEntry[]) => void;
  onBackToMonitor: () => void;
}

const VIOLATION_FILTERS = [
  { value: "all", label: "Semua Pelanggaran" },
  { value: "NO-Hardhat", label: "Tanpa Helm" },
  { value: "NO-Safety Vest", label: "Tanpa Rompi" },
  { value: "NO-Mask", label: "Tanpa Masker" },
] as const;

const SOURCE_FILTERS = [
  { value: "all", label: "Semua Sumber" },
  { value: "Live CCTV", label: "Live CCTV" },
  { value: "Live Webcam", label: "Live Webcam" },
] as const;

export function ViolationLogView({
  logs,
  isPaused,
  onClearLogs,
  onExportCsv,
  onBackToMonitor,
}: ViolationLogViewProps) {
  const [violationFilter, setViolationFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [previewEntry, setPreviewEntry] = useState<ViolationLogEntry | null>(
    null,
  );

  const filteredLogs = useMemo(() => {
    return logs.filter((entry) => {
      if (violationFilter !== "all" && entry.className !== violationFilter) {
        return false;
      }
      if (sourceFilter !== "all" && entry.sourceLabel !== sourceFilter) {
        return false;
      }
      return true;
    });
  }, [logs, violationFilter, sourceFilter]);

  useEffect(() => {
    if (!previewEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewEntry(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewEntry]);

  const hasActiveFilter = violationFilter !== "all" || sourceFilter !== "all";

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 sm:px-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Log Pelanggaran K3
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  isPaused
                    ? "bg-amber-50 text-amber-800"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isPaused ? "bg-amber-500" : "animate-pulse bg-emerald-500"
                  }`}
                />
                {isPaused
                  ? "Stream dijeda"
                  : "Pemantauan aktif di background"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
              {hasActiveFilter
                ? `Menampilkan ${filteredLogs.length} dari ${logs.length} insiden tercatat`
                : `${logs.length} insiden tercatat sesi ini · cooldown anti-spam 3 detik per jenis pelanggaran`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-600">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                aria-label="Filter jenis pelanggaran"
                value={violationFilter}
                onChange={(e) => setViolationFilter(e.target.value)}
                className="bg-transparent pr-1 text-xs font-medium text-slate-700 focus:outline-none"
              >
                {VIOLATION_FILTERS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-600">
              <select
                aria-label="Filter sumber kamera"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="bg-transparent pr-1 text-xs font-medium text-slate-700 focus:outline-none"
              >
                {SOURCE_FILTERS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={filteredLogs.length === 0}
              onClick={() => onExportCsv(filteredLogs)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5 text-slate-600" />
              Export CSV
            </button>

            {logs.length > 0 && (
              <button
                type="button"
                onClick={onClearLogs}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Bersihkan
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-900">
              Belum ada pelanggaran K3 tercatat
            </h3>
            <p className="mt-1 max-w-md text-xs text-slate-500">
              Insiden akan masuk ke daftar ini secara otomatis beserta snapshot
              frame setiap kali pekerja tanpa APD wajib terdeteksi oleh kamera.
            </p>
            <button
              type="button"
              onClick={onBackToMonitor}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-teal-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Pemantauan Live
            </button>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <p className="text-sm font-medium text-slate-800">
              Tidak ada insiden yang sesuai filter
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Ubah pilihan jenis pelanggaran atau sumber kamera untuk melihat
              catatan lainnya.
            </p>
            <button
              type="button"
              onClick={() => {
                setViolationFilter("all");
                setSourceFilter("all");
              }}
              className="mt-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="thin-scroll max-h-[calc(100vh-190px)] overflow-y-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50/95 text-[11px] font-semibold uppercase tracking-wide text-slate-500 backdrop-blur-sm">
                <tr>
                  <th className="w-32 px-4 py-2.5 sm:px-5">Snapshot</th>
                  <th className="px-4 py-2.5">Waktu (WIB)</th>
                  <th className="px-4 py-2.5">Jenis Pelanggaran</th>
                  <th className="px-4 py-2.5">Confidence</th>
                  <th className="px-4 py-2.5">Sumber Kamera</th>
                  <th className="px-4 py-2.5 text-right sm:px-5">
                    Pekerja di Frame
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLogs.map((entry) => (
                  <tr
                    key={entry.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-4 py-2.5 sm:px-5">
                      {entry.snapshotUrl ? (
                        <button
                          type="button"
                          onClick={() => setPreviewEntry(entry)}
                          className="group relative block overflow-hidden rounded border border-slate-200 bg-slate-900"
                          title="Klik untuk perbesar snapshot"
                        >
                          <img
                            src={entry.snapshotUrl}
                            alt={`Snapshot ${entry.violationLabel}`}
                            className="h-12 w-22 object-cover transition-transform group-hover:scale-105"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-slate-950/0 text-white opacity-0 transition-all group-hover:bg-slate-950/35 group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ) : (
                        <div className="flex h-12 w-22 items-center justify-center rounded border border-slate-200 bg-slate-100 text-[10px] text-slate-400">
                          No Frame
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-slate-700 tabular-nums">
                      {entry.timestampWib}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="inline-flex items-center rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-semibold text-rose-700">
                        {entry.violationLabel}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-rose-600"
                            style={{ width: `${entry.confidencePct}%` }}
                          />
                        </div>
                        <span className="font-mono font-semibold text-slate-800 tabular-nums">
                          {entry.confidencePct}%
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-slate-600">
                      {entry.sourceLabel}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono font-medium text-slate-700 tabular-nums sm:px-5">
                      {entry.workerCount} orang
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Snapshot Preview Modal */}
      {previewEntry && previewEntry.snapshotUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview snapshot ${previewEntry.violationLabel}`}
          onClick={() => setPreviewEntry(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700">
                  {previewEntry.violationLabel}
                </span>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  {previewEntry.timestampWib}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewEntry(null)}
                aria-label="Tutup preview"
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-slate-950 p-2">
              <img
                src={previewEntry.snapshotUrl}
                alt={`Snapshot ${previewEntry.violationLabel}`}
                className="mx-auto max-h-[65vh] w-full rounded object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600 tabular-nums">
              <span>Sumber: {previewEntry.sourceLabel}</span>
              <span>Confidence: {previewEntry.confidencePct}%</span>
              <span>Pekerja di frame: {previewEntry.workerCount} orang</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
