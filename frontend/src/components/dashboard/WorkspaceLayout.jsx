import { memo, useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import toast from "react-hot-toast";
import DeleteConfirmationDialog from "../common/DeleteConfirmationDialog.jsx";
import DashboardHeader from "./DashboardHeader.jsx";
import DashboardSidebar from "./DashboardSidebar.jsx";
import PageLoadingIndicator from "./PageLoadingIndicator.jsx";
import ProjectFormDialog from "./projects/ProjectFormDialog.jsx";
import { removeProject, fetchProjects } from "../../features/projects/projectsThunk.js";
import { getErrorMessage } from "../../utils/getErrorMessage.js";

const WorkspaceLayout = memo(function WorkspaceLayout({ isAdmin = false }) {
  const dispatch = useDispatch();
  const deleteStatus = useSelector((state) => state.projectsSlice.deleteStatus);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);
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
    if (!isAdmin) dispatch(fetchProjects());
  }, [dispatch, isAdmin]);

  const openCreateProject = useCallback(() => {
    setEditingProject(null);
    setIsProjectDialogOpen(true);
  }, []);

  const openEditProject = useCallback((project) => {
    setEditingProject(project);
    setIsProjectDialogOpen(true);
  }, []);

  const closeProjectDialog = useCallback(() => {
    setIsProjectDialogOpen(false);
    setEditingProject(null);
  }, []);

  const confirmDeleteProject = useCallback(async () => {
    if (!deletingProject) return;
    try {
      await dispatch(removeProject(deletingProject.id)).unwrap();
      toast.success("Project deleted.");
      setDeletingProject(null);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not delete project."));
    }
  }, [deletingProject, dispatch]);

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
        onCreateProject={openCreateProject}
        onDeleteProject={setDeletingProject}
        onEditProject={openEditProject}
        onClose={closeSidebar}
        onToggleCollapse={toggleSidebar}
      />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <DashboardHeader
          isAdmin={isAdmin}
          onCreateProject={openCreateProject}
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
      {!isAdmin && isProjectDialogOpen && (
        <ProjectFormDialog
          onClose={closeProjectDialog}
          project={editingProject}
        />
      )}
      {!isAdmin && (
        <DeleteConfirmationDialog
          intro="Delete project"
          isDeleting={
            deletingProject
              ? deleteStatus[String(deletingProject.id)] === "loading"
              : false
          }
          itemName={deletingProject?.project_name || ""}
          onClose={() => setDeletingProject(null)}
          onConfirm={confirmDeleteProject}
          open={Boolean(deletingProject)}
          title="Delete project?"
        />
      )}
    </div>
  );
});

export default WorkspaceLayout;
