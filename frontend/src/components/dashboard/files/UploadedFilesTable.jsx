import { memo } from "react";
import {
  Button,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { File02Icon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import TableSkeleton from "../../common/TableSkeleton.jsx";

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
  error,
  onOpen,
  onRetry,
}) {
  return (
    <section className="mt-8 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Your datasets</h3>
          <p className="mt-1 text-xs text-slate-500">
            CSV and Excel datasets uploaded to your workspace
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {files.length} {files.length === 1 ? "file" : "files"}
        </span>
      </div>

      {error ? (
        <div className="flex flex-col items-center gap-3 px-5 py-8 sm:px-7">
          <p className="text-sm font-medium text-slate-700">
            Files could not be loaded
          </p>
          <button
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-indigo-600 transition hover:border-indigo-200 hover:bg-indigo-50"
            onClick={onRetry}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : isLoading ? (
        <div className="overflow-x-auto">
          <TableSkeleton columns={5} rows={4} />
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
                {["File name", "Rows", "File size", "Uploaded", "Preview"].map(
                  (label) => (
                    <TableCell
                      className="!bg-slate-50 !text-xs !font-semibold !text-slate-500"
                      key={label}
                    >
                      {label}
                    </TableCell>
                  ),
                )}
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
                      <Button
                        aria-label={`Open ${file.file_name} preview`}
                        disabled={isOpening}
                        onClick={() => onOpen(file.id)}
                        size="small"
                        startIcon={isOpening ? <CircularProgress size={15} /> : (
                          <PikaIcon
                            aria-hidden="true"
                            icon={File02Icon}
                            size={15}
                          />
                        )}
                        variant="outlined"
                      >
                        Open
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </section>
  );
});

export default UploadedFilesTable;
