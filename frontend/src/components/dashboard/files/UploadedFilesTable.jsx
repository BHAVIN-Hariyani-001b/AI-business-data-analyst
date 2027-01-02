import { memo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { DeleteDustbin01Icon, File02Icon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import ActionButton from "../../common/ActionButton.jsx";
import TableSkeleton from "../../common/TableSkeleton.jsx";
import DeleteConfirmationDialog from "../../common/DeleteConfirmationDialog.jsx";

const formatFileSize = (size) => {
  if (!Number.isFinite(size)) return "—";
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const formatDate = (date) => {
  if (!date) return "—";
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? "—"
    : parsedDate.toLocaleDateString();
};

const UploadedFilesTable = memo(function UploadedFilesTable({
  files,
  previewStatus,
  isLoading,
  deleteStatus,
  error,
  title = "Your datasets",
  description = "CSV and Excel datasets uploaded to your workspace",
  totalFileCount = files.length,
  onOpen,
  onDelete,
  onRetry,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const isDeleting = selectedFile
    ? deleteStatus[String(selectedFile.id)] === "loading"
    : false;

  const confirmDelete = async () => {
    if (!selectedFile || isDeleting) return;
    if (await onDelete(selectedFile.id)) setSelectedFile(null);
  };

  return (
    <section className="mt-8 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-500">
            {description}
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {files.length < totalFileCount
            ? `${files.length} of ${totalFileCount} files`
            : `${files.length} ${files.length === 1 ? "file" : "files"}`}
        </span>
      </div>

      {error ? (
        <div className="flex flex-col items-center gap-3 px-5 py-8 sm:px-7">
          <p className="text-sm font-medium text-slate-700">
            Files could not be loaded
          </p>
          <ActionButton
            className="rounded-xl font-semibold text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50"
            size="compact"
            onClick={onRetry}
            type="button"
          >
            Retry
          </ActionButton>
        </div>
      ) : isLoading ? (
        <div className="overflow-x-auto">
          <TableSkeleton columns={6} rows={4} />
        </div>
      ) : files.length === 0 ? (
        <div className="px-5 py-12 text-center sm:px-7">
          <p className="text-sm font-medium text-slate-700">
            No datasets uploaded yet
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Upload a CSV or XLSX file to see it here.
          </p>
        </div>
      ) : (
        <TableContainer className="max-h-[460px]">
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {[
                  "File name",
                  "Rows",
                  "File size",
                  "Uploaded",
                  "Preview",
                  "Actions",
                ].map((label) => (
                  <TableCell
                    className="!bg-slate-50 !text-xs !font-semibold !text-slate-500"
                    key={label}
                  >
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {files.map((file) => {
                const isOpening = previewStatus[file.id] === "loading";
                return (
                  <TableRow hover key={file.id}>
                    <TableCell className="!max-w-[260px] !font-medium !text-slate-800">
                      <span className="block truncate">{file.file_name}</span>
                    </TableCell>
                    <TableCell className="!text-slate-600">
                      {Number(file.rows || 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="!text-slate-600">
                      {formatFileSize(file.size_bytes)}
                    </TableCell>
                    <TableCell className="!text-slate-600">
                      {formatDate(file.uploaded_at)}
                    </TableCell>
                    <TableCell>
                      <ActionButton
                        aria-label={`Open ${file.file_name} preview`}
                        disabled={isOpening}
                        onClick={() => onOpen(file.id)}
                        size="compact"
                        type="button"
                        variant="blue"
                      >
                        {isOpening ? (
                          <span
                            aria-label="Opening"
                            className="size-3.5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600"
                            role="status"
                          />
                        ) : (
                          <PikaIcon
                            aria-hidden="true"
                            icon={File02Icon}
                            size={15}
                          />
                        )}
                        Open
                      </ActionButton>
                    </TableCell>
                    <TableCell>
                      <ActionButton
                        aria-label={`Delete ${file.file_name}`}
                        onClick={() => setSelectedFile(file)}
                        size="compact"
                        type="button"
                        variant="rose"
                      >
                        <PikaIcon
                          aria-hidden="true"
                          icon={DeleteDustbin01Icon}
                          size={15}
                        />
                        Delete
                      </ActionButton>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <DeleteConfirmationDialog
        confirmLabel="Delete"
        confirmingLabel="Deleting..."
        intro="Are you sure you want to delete"
        isDeleting={isDeleting}
        itemName={selectedFile?.file_name}
        onClose={() => setSelectedFile(null)}
        onConfirm={confirmDelete}
        open={Boolean(selectedFile)}
        suffix="? This action cannot be undone."
        title="Delete dataset?"
      />
    </section>
  );
});

export default UploadedFilesTable;
