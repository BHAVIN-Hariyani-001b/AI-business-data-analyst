import { memo, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { SidebarMenuIcon, UploadUpIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { getPageTitle } from "./navigation.js";

const DashboardHeader = memo(function DashboardHeader({
  isAdmin,
  onMenuClick,
}) {
  const { pathname } = useLocation();
  const pageTitle = useMemo(() => getPageTitle(pathname), [pathname]);
  const uploadPath = isAdmin ? "/admin/upload" : "/upload";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation"
          className="grid size-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <PikaIcon aria-hidden="true" icon={SidebarMenuIcon} size={19} />
        </button>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-slate-400">
            {isAdmin ? "Administration" : "Workspace"}
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-500">{pageTitle}</span>
          </p>
          <h1 className="mt-0.5 truncate font-display text-lg font-semibold tracking-[-0.025em] text-slate-900">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <Link
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 sm:px-4"
          to={uploadPath}
        >
          <PikaIcon aria-hidden="true" icon={UploadUpIcon} size={16} />
          <span className="hidden sm:inline">Upload data</span>
        </Link>
      </div>
    </header>
  );
});

export default DashboardHeader;
