import { DatabaseIcon, GraphTrendLineUpwardIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";

function DataPilotLoader({ message = "Preparing your workspace" }) {
  return (
    <div
      className="grid min-h-[65vh] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,rgba(79,70,229,0.08),transparent_34rem),#f8fafc] text-slate-900"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Preparing DataPilot BI</span>
      <div
        className="flex min-w-[260px] items-center gap-3.5 rounded-[18px] border border-slate-200 bg-white/90 px-5 py-[18px] shadow-[0_16px_42px_rgba(15,23,42,0.08)]"
        aria-hidden="true"
      >
        <div className="relative grid size-[46px] shrink-0 place-items-center rounded-[14px] bg-indigo-50 text-indigo-600">
          <PikaIcon icon={DatabaseIcon} size={25} />
          <span className="absolute -bottom-1 -right-1 grid size-[22px] place-items-center rounded-full border-2 border-white bg-emerald-500 text-white">
            <PikaIcon icon={GraphTrendLineUpwardIcon} size={16} />
          </span>
        </div>
        <div className="grid gap-1 whitespace-nowrap">
          <strong className="text-[13px] tracking-[-.02em]">DataPilot <span className="text-indigo-600">BI</span></strong>
          <small className="text-[11px] text-slate-500">{message}</small>
        </div>
        <div className="ml-auto flex h-[25px] items-center gap-[3px]">
          {[0, 1, 2, 3, 4].map((bar) => (
            <i key={bar} className="h-2 w-[3px] animate-pulse rounded-full bg-indigo-600" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default DataPilotLoader;
