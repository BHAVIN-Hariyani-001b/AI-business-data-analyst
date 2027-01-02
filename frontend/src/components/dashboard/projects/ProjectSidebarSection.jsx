import { useEffect, useRef, useState } from "react";
import {
  DeleteDustbin01Icon,
  FolderIcon,
  PencilEditIcon,
  PlusIcon,
  ThreeDotsMenuVerticalIcon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../../../features/projects/projectsThunk.js";
import { setSelectedProject } from "../../../features/projects/projectsSlice.js";

const ProjectSidebarSection = ({
  isCollapsed,
  onCreate,
  onDelete,
  onEdit,
}) => {
  const dispatch = useDispatch();
  const { projects, selectedProjectId, listStatus, listError } = useSelector(
    (state) => state.projectsSlice,
  );
  const [menuProjectId, setMenuProjectId] = useState(null);
  const actionsRef = useRef(null);

  useEffect(() => {
    if (!menuProjectId) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!actionsRef.current?.contains(event.target)) {
        setMenuProjectId(null);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuProjectId(null);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuProjectId]);

  return (
    <section aria-label="Projects" className={isCollapsed ? "lg:hidden" : ""}>
      <div className="mb-2 flex items-center justify-between px-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
          Projects
        </p>
        <button
          aria-label="Create project"
          className="grid size-7 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
          onClick={onCreate}
          title="Create project"
          type="button"
        >
          <PikaIcon aria-hidden="true" icon={PlusIcon} size={16} />
        </button>
      </div>

      <div className="space-y-1">
        {listStatus === "loading" && projects.length === 0 && (
          <p className="px-3 py-2 text-[11px] text-slate-400">
            Loading projects...
          </p>
        )}
        {listStatus === "failed" && (
          <div className="px-3 py-2">
            <p className="text-[11px] leading-4 text-rose-600">
              {listError || "Could not load projects."}
            </p>
            <button
              className="mt-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
              onClick={() => dispatch(fetchProjects())}
              type="button"
            >
              Try again
            </button>
          </div>
        )}
        {projects.map((project) => {
          const isSelected =
            String(selectedProjectId) === String(project.id);
          return (
            <div
              className="group/project relative"
              key={project.id}
              ref={menuProjectId === project.id ? actionsRef : null}
            >
              <button
                aria-current={isSelected ? "true" : undefined}
                className={`flex min-h-10 w-full items-center gap-2 rounded-xl px-3 pr-10 text-left text-[12px] font-medium transition-colors ${
                  isSelected
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
                onClick={() => dispatch(setSelectedProject(project.id))}
                title={project.project_name}
                type="button"
              >
                <PikaIcon
                  aria-hidden="true"
                  className="shrink-0"
                  icon={FolderIcon}
                  size={15}
                />
                <span className="truncate">{project.project_name}</span>
              </button>
              <button
                aria-label={`Actions for ${project.project_name}`}
                aria-expanded={menuProjectId === project.id}
                className="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-600 sm:opacity-0 sm:group-hover/project:opacity-100 sm:focus-visible:opacity-100"
                onClick={(event) => {
                  event.stopPropagation();
                  setMenuProjectId((current) =>
                    current === project.id ? null : project.id,
                  );
                }}
                type="button"
              >
                <PikaIcon
                  aria-hidden="true"
                  icon={ThreeDotsMenuVerticalIcon}
                  size={15}
                />
              </button>
              {menuProjectId === project.id && (
                <div
                  className="absolute right-1 top-9 z-30 w-40 rounded-md border border-slate-200 bg-white p-1 text-slate-700 shadow-lg"
                  role="menu"
                >
                  <button
                    className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-xs hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"
                    onClick={() => {
                      onEdit(project);
                      setMenuProjectId(null);
                    }}
                    role="menuitem"
                    type="button"
                  >
                    <PikaIcon aria-hidden="true" icon={PencilEditIcon} size={15} />
                    Rename
                  </button>
                  <button
                    className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 focus-visible:bg-rose-50 focus-visible:outline-none"
                    onClick={() => {
                      onDelete(project);
                      setMenuProjectId(null);
                    }}
                    role="menuitem"
                    type="button"
                  >
                    <PikaIcon aria-hidden="true" icon={DeleteDustbin01Icon} size={15} />
                    Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {listStatus === "succeeded" && projects.length === 0 && (
          <button
            className="flex w-full items-center gap-2 rounded-xl border border-dashed border-slate-200 px-3 py-3 text-left text-[11px] text-slate-500 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700"
            onClick={onCreate}
            type="button"
          >
            <PikaIcon aria-hidden="true" icon={FolderIcon} size={15} />
            Create your first project
          </button>
        )}
      </div>
    </section>
  );
};

export default ProjectSidebarSection;
