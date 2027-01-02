import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import ActionButton from "../../common/ActionButton.jsx";
import { createProject, updateProject } from "../../../features/projects/projectsThunk.js";

const ProjectFormDialog = ({ onClose, project }) => {
  const dispatch = useDispatch();
  const createStatus = useSelector((state) => state.projectsSlice.createStatus);
  const updateStatus = useSelector((state) =>
    project ? state.projectsSlice.updateStatus[String(project.id)] : "idle",
  );
  const [projectName, setProjectName] = useState(project?.project_name || "");
  const [projectDescription, setProjectDescription] = useState(
    project?.project_desc || "",
  );
  const dialogRef = useRef(null);
  const isSaving =
    createStatus === "loading" || updateStatus === "loading";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    const data = {
      project_name: projectName.trim(),
      project_desc: projectDescription.trim() || null,
    };

    try {
      if (project) {
        await dispatch(
          updateProject({ projectId: project.id, data }),
        ).unwrap();
        toast.success("Project updated.");
      } else {
        await dispatch(createProject(data)).unwrap();
        toast.success("Project created.");
      }
      onClose();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : project
            ? "Could not update project."
            : "Could not create project.",
      );
    }
  };

  return (
    <dialog
      aria-labelledby="project-form-title"
      className="fixed left-1/2 top-1/2 m-0 max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-slate-200 bg-white p-0 text-slate-950 shadow-xl backdrop:bg-slate-950/40"
      onCancel={(event) => {
        event.preventDefault();
        if (!isSaving) onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current && !isSaving) onClose();
      }}
      ref={dialogRef}
    >
      <form onSubmit={submit}>
        <div className="border-b border-slate-100 px-6 py-5">
          <h2
            className="text-lg font-semibold tracking-tight"
            id="project-form-title"
          >
            {project ? "Edit project" : "Create a project"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {project
              ? "Update your project name or description."
              : "Give your workspace a name to get started."}
          </p>
        </div>
        <div className="grid gap-4 px-6 py-5">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Project name
            <input
              autoFocus
              className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
              disabled={isSaving}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="e.g. Sales analysis"
              required
              value={projectName}
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Description <span className="font-normal text-slate-400">Optional</span>
            <textarea
              className="min-h-24 w-full resize-y rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
              disabled={isSaving}
              onChange={(event) => setProjectDescription(event.target.value)}
              placeholder="What are you exploring in this project?"
              value={projectDescription}
            />
          </label>
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-100 px-6 py-4">
          <ActionButton
            disabled={isSaving}
            onClick={onClose}
            type="button"
          >
            Cancel
          </ActionButton>
          <ActionButton
            disabled={isSaving || !projectName.trim()}
            type="submit"
            variant="primary"
          >
            {isSaving ? "Saving..." : project ? "Save changes" : "Create project"}
          </ActionButton>
        </div>
      </form>
    </dialog>
  );
};

export default ProjectFormDialog;
