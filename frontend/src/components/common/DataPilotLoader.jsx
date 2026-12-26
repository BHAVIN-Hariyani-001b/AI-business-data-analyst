import logo from "../../assets/image/logo.png";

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
        <img alt="" className="size-[46px] shrink-0 object-contain" src={logo} />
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
