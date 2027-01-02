import { memo } from "react";
import { NavLink } from "react-router-dom";
import { UserButton, useUser } from "@clerk/react";
import {
  DatabaseIcon,
  MultipleCrossCancelCircleIcon,
  SidebarMenuIcon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { getDashboardNavigation } from "./navigation.js";
import ProjectSidebarSection from "./projects/ProjectSidebarSection.jsx";
import logo from "../../assets/image/logo.png";

const DashboardSidebar = memo(function DashboardSidebar({
  isAdmin,
  isOpen,
  isCollapsed,
  onClose,
  onToggleCollapse,
  onCreateProject,
  onEditProject,
  onDeleteProject,
}) {
  const navigation = getDashboardNavigation(isAdmin);
  const { user } = useUser();
  const isCompact = isCollapsed;

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
          onClick={onClose}
          type="button"
        />
      )}
      <aside
        aria-label="Main navigation"
        className={`group/sidebar fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-slate-200 bg-white shadow-[12px_0_40px_rgba(15,23,42,0.06)] transition-[width,transform] duration-300 ease-out lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0 lg:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCompact ? "lg:w-[72px]" : "lg:w-[280px]"}`}
      >
        <div
          className={`flex shrink-0 items-center border-b border-slate-100 ${
            isCompact
              ? "h-[72px] justify-between px-4 lg:px-2"
              : "h-[72px] justify-between px-4"
          }`}
        >
          <div
            className={`relative flex min-w-0 items-center justify-center ${isCompact && 'w-full'}`}
          >
            <NavLink
              aria-label="DataPilot home"
              className={`group flex min-w-0 items-center gap-3 ${
                isCompact ? "lg:gap-0" : ""
              }`}
              onClick={onClose}
              to={isAdmin ? "/admin" : "/dashboard"}
            >
              <img
                alt=""
                aria-hidden="true"
                className={`size-10 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 ${
                  isCompact
                    ? "lg:size-7 lg:group-hover/sidebar:opacity-0"
                    : ""
                }`}
                src={logo}
              />
              <span className={`min-w-0 ${isCompact ? "lg:hidden" : ""}`}>
                <span className="block truncate font-display text-[16px] font-bold tracking-[-0.03em] text-slate-900">
                  DataPilot <span className="text-indigo-600">BI</span>
                </span>
                <span className="mt-0.5 block truncate text-[10px] font-medium text-slate-400">
                  {isAdmin ? "Admin workspace" : "Analytics workspace"}
                </span>
              </span>
            </NavLink>
            {isCompact && (
              <button
                aria-label="Open sidebar"
                aria-controls="workspace-navigation"
                aria-expanded={false}
                aria-keyshortcuts="Control+B Meta+B"
                className="pointer-events-none absolute inset-0 z-10 hidden place-items-center rounded-lg border border-transparent text-slate-500 opacity-0 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 hover:ring-2 hover:ring-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 group-hover/sidebar:pointer-events-auto group-hover/sidebar:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 lg:grid"
                onClick={onToggleCollapse}
                title="Open sidebar"
                type="button"
              >
                <PikaIcon aria-hidden="true" icon={SidebarMenuIcon} size={18} />
              </button>
            )}
          </div>
          {!isCompact && (
            <button
              aria-label="Collapse sidebar"
              aria-controls="workspace-navigation"
              aria-expanded={true}
              aria-keyshortcuts="Control+B Meta+B"
              className="hidden size-8 shrink-0 place-items-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 hover:ring-2 hover:ring-blue-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:grid"
              onClick={onToggleCollapse}
              title="Collapse sidebar (Ctrl+B)"
              type="button"
            >
              <PikaIcon aria-hidden="true" icon={SidebarMenuIcon} size={18} />
            </button>
          )}
          <button
            aria-label="Close navigation"
            className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            onClick={onClose}
            type="button"
          >
            <PikaIcon
              aria-hidden="true"
              icon={MultipleCrossCancelCircleIcon}
              size={18}
            />
          </button>
        </div>

        <nav
          id="workspace-navigation"
          aria-label="Workspace navigation"
          className={`flex-1 space-y-6 overflow-y-auto py-6 ${
            isCompact ? "px-2 lg:px-2" : "px-3"
          }`}
        >
          {navigation.map((section) => (
            <section aria-label={section.label} key={section.label}>
              <p
                className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400 ${
                  isCompact ? "lg:sr-only" : ""
                }`}
              >
                {section.label}
              </p>
              <div className="space-y-1">
                {section.items.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    className={({ isActive }) =>
                      `group flex min-h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-semibold transition-colors ${
                        isActive
                          ? "bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-100"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                      } ${isCompact ? "justify-center lg:px-0" : ""}`
                    }
                    end={label === "Overview"}
                    key={to}
                    onClick={onClose}
                    title={isCompact ? label : undefined}
                    to={to}
                  >
                    <PikaIcon
                      aria-hidden="true"
                      className="shrink-0"
                      icon={Icon}
                      size={17}
                    />
                    <span className={isCompact ? "lg:sr-only" : ""}>
                      {label}
                    </span>
                  </NavLink>
                ))}
              </div>
            </section>
          ))}
          {!isAdmin && (
            <ProjectSidebarSection
              isCollapsed={isCompact}
              onCreate={onCreateProject}
              onDelete={onDeleteProject}
              onEdit={onEditProject}
            />
          )}
          <section
            aria-label="Recent datasets"
            className={isCompact ? "lg:hidden" : ""}
          >
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
              Recent
            </p>
            <div className="rounded-xl border border-dashed border-slate-200 px-3 py-3.5">
              <span className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
                <PikaIcon aria-hidden="true" icon={DatabaseIcon} size={15} />
                No datasets yet
              </span>
              <p className="mt-1.5 pl-[23px] text-[10px] leading-4 text-slate-400">
                Your recent files will show here.
              </p>
            </div>
          </section>
        </nav>

        <div
          className={`border-t border-slate-100 p-3 ${
            isCompact ? "lg:px-2" : ""
          }`}
        >
          <div
            className={`flex min-h-12 items-center gap-2 rounded-xl bg-slate-50 p-2 ${
              isCompact ? "justify-center" : ""
            }`}
          >
            <UserButton
              afterSignOutUrl="/"
              appearance={{ elements: { avatarBox: "size-8" } }}
            />
            <div
              className={`min-w-0 flex-1 ${
                isCompact ? "lg:hidden" : ""
              }`}
              title={user?.fullName || "Profile"}
            >
              <span className="block truncate text-xs font-semibold text-slate-800">
                {user?.fullName || "Your profile"}
              </span>
              <span className="mt-0.5 block truncate text-[10px] text-slate-500">
                {user?.primaryEmailAddress?.emailAddress || "Manage account"}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
});

export default DashboardSidebar;
