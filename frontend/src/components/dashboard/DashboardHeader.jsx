import { memo, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDownIcon,
  PlusIcon,
  SidebarMenuIcon,
  UploadUpIcon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { getPageTitle } from "./navigation.js";

const DashboardHeader = memo(function DashboardHeader({
  isAdmin,
  onMenuClick,
  onCreateProject,
}) {
  const [createMenuAnchor, setCreateMenuAnchor] = useState(null);
  const createMenuRef = useRef(null);
  const { pathname } = useLocation();
  const pageTitle = useMemo(() => getPageTitle(pathname), [pathname]);
  const uploadPath = isAdmin ? "/admin/upload" : "/upload";

  useEffect(() => {
    if (!createMenuAnchor) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!createMenuRef.current?.contains(event.target)) {
        setCreateMenuAnchor(null);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setCreateMenuAnchor(null);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [createMenuAnchor]);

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
        {isAdmin ? (
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-indigo-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 sm:px-4"
            to={uploadPath}
          >
            <PikaIcon aria-hidden="true" icon={UploadUpIcon} size={16} />
            <span className="hidden sm:inline">Upload data</span>
          </Link>
        ) : (
          <div className="relative" ref={createMenuRef}>
            <button
              aria-expanded={Boolean(createMenuAnchor)}
              aria-haspopup="menu"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              onClick={() => setCreateMenuAnchor((open) => !open)}
              type="button"
            >
              <PikaIcon aria-hidden="true" icon={PlusIcon} size={16} />
              Create
              <PikaIcon
                aria-hidden="true"
                className="ml-1"
                icon={ChevronDownIcon}
                size={14}
              />
            </button>
            {createMenuAnchor && (
              <div
                className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-slate-200 bg-white p-1 text-slate-700 shadow-lg"
                role="menu"
              >
                <button
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                  onClick={() => {
                    setCreateMenuAnchor(null);
                    onCreateProject();
                  }}
                  role="menuitem"
                  type="button"
                >
                  <PikaIcon
                    aria-hidden="true"
                    className="text-slate-500"
                    icon={PlusIcon}
                    size={16}
                  />
                  New project
                </button>
                <Link
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                  onClick={() => setCreateMenuAnchor(null)}
                  role="menuitem"
                  to={uploadPath}
                >
                  <PikaIcon
                    aria-hidden="true"
                    className="text-slate-500"
                    icon={UploadUpIcon}
                    size={16}
                  />
                  Upload data
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
});

export default DashboardHeader;
