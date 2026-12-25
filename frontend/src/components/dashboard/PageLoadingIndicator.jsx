import { memo } from "react";

const PageLoadingIndicator = memo(function PageLoadingIndicator() {
  return (
    <div
      aria-label="Loading workspace page"
      className="absolute inset-0 z-10 grid place-items-center bg-[#f7f8fc]/70 p-5 backdrop-blur-[2px]"
      role="status"
    >
      <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/95 px-5 py-4 shadow-[0_16px_44px_rgba(15,23,42,0.12)]">
        <span aria-hidden="true" className="page-load-orbit">
          <span className="page-load-orbit__core" />
          <span className="page-load-orbit__dot" />
        </span>
        <span className="min-w-[155px]">
          <span className="block text-xs font-semibold text-slate-800">
            Preparing your workspace
          </span>
          <span className="mt-1.5 flex h-3 items-center gap-1" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((bar) => (
              <span className="page-load-bar" key={bar} />
            ))}
          </span>
        </span>
      </div>
    </div>
  );
});

export default PageLoadingIndicator;
