import { memo, useCallback, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import DashboardHeader from "./DashboardHeader.jsx";
import DashboardSidebar from "./DashboardSidebar.jsx";
import PageLoadingIndicator from "./PageLoadingIndicator.jsx";

const WorkspaceLayout = memo(function WorkspaceLayout({ isAdmin = false }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () =>
      typeof window !== "undefined" &&
      window.localStorage.getItem("datapilot-sidebar-collapsed") === "true",
  );
  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const toggleSidebar = useCallback(
    () => setSidebarCollapsed((collapsed) => !collapsed),
    [],
  );
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const isNavigating = navigation.state !== "idle";

  useEffect(() => {
    window.localStorage.setItem(
      "datapilot-sidebar-collapsed",
      String(sidebarCollapsed),
    );
  }, [sidebarCollapsed]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "b" &&
        !["INPUT", "TEXTAREA"].includes(event.target.tagName) &&
        !event.target.isContentEditable
      ) {
        event.preventDefault();
        if (window.matchMedia("(min-width: 1024px)").matches) {
          toggleSidebar();
        } else {
          setSidebarOpen((open) => !open);
        }
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [toggleSidebar]);

  return (
    <div className="min-h-screen bg-[#f7f8fc] font-body text-slate-700 lg:flex">
      <DashboardSidebar
        isAdmin={isAdmin}
        isCollapsed={sidebarCollapsed}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
        onToggleCollapse={toggleSidebar}
      />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <DashboardHeader
          isAdmin={isAdmin}
          onMenuClick={openSidebar}
        />
        <main
          aria-busy={isNavigating}
          className="relative mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-7 sm:py-9 lg:px-10"
        >
          {isNavigating && <PageLoadingIndicator />}
          <div className="workspace-page-enter" key={pathname}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
});

export default WorkspaceLayout;
