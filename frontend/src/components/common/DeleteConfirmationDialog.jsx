import { useEffect, useId, useRef } from "react";
import { CircularProgress } from "@mui/material";
import ActionButton from "./ActionButton.jsx";

const DeleteConfirmationDialog = ({
  confirmLabel = "Delete",
  confirmingLabel = "Deleting...",
  intro,
  isDeleting,
  itemName,
  onClose,
  onConfirm,
  open,
  suffix = "This action cannot be undone.",
  title,
}) => {
  const dialogRef = useRef(null);
  const id = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      aria-describedby={`delete-confirm-description-${id}`}
      aria-labelledby={`delete-confirm-title-${id}`}
      className="fixed left-1/2 top-1/2 m-0 max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-slate-200 bg-white p-0 text-slate-950 shadow-lg backdrop:bg-black/50"
      onCancel={(event) => {
        event.preventDefault();
        if (!isDeleting) onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current && !isDeleting) onClose();
      }}
      ref={dialogRef}
    >
      <div className="p-6">
        <h2
          className="text-lg font-semibold leading-none tracking-tight"
          id={`delete-confirm-title-${id}`}
        >
          {title}
        </h2>
        <p
          className="mt-3 text-sm leading-6 text-slate-500"
          id={`delete-confirm-description-${id}`}
        >
          {intro}{" "}
          <span className="font-medium text-slate-900">{itemName}</span>
          {suffix}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <ActionButton
            disabled={isDeleting}
            onClick={onClose}
            type="button"
          >
            Cancel
          </ActionButton>
          <ActionButton
            disabled={isDeleting}
            onClick={onConfirm}
            type="button"
            variant="destructive"
          >
            {isDeleting && (
              <CircularProgress
                aria-label={confirmingLabel}
                className="!text-white"
                size={15}
              />
            )}
            {isDeleting ? confirmingLabel : confirmLabel}
          </ActionButton>
        </div>
      </div>
    </dialog>
  );
};

export default DeleteConfirmationDialog;
