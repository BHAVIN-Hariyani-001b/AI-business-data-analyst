import { memo } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import { MultipleCrossCancelCircleIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";

const FilePreviewDialog = memo(function FilePreviewDialog({
  file,
  isLoading,
  onPageChange,
  onClose,
}) {
  if (!file) return null;

  const columns = file.columns || Object.keys(file.preview?.[0] || {});
  const rowsPerPage = file.limit || file.preview?.length || 100;
  const page = Math.floor((file.skip || 0) / rowsPerPage);

  return (
    <Dialog fullWidth maxWidth="lg" onClose={onClose} open>
      <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-7 sm:pt-7">
        <div className="min-w-0">
          <DialogTitle className="!p-0 !font-display !text-xl !font-semibold !text-slate-950">
            {file.file_name}
          </DialogTitle>
          <p className="mt-1 text-sm text-slate-500">
            Showing {file.preview?.length || 0} preview rows
            {Number.isFinite(file.rows) ? ` of ${file.rows.toLocaleString()}` : ""}
          </p>
        </div>
        <IconButton aria-label="Close preview" onClick={onClose} size="small">
          <PikaIcon
            aria-hidden="true"
            icon={MultipleCrossCancelCircleIcon}
            size={18}
          />
        </IconButton>
      </div>
      <DialogContent className="!px-5 !pb-6 !pt-4 sm:!px-7">
        {isLoading && <LinearProgress className="!mb-3" />}
        <TableContainer className="max-h-[65vh] rounded-xl border border-slate-200">
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    className="!bg-slate-50 !font-semibold !text-slate-700"
                    key={column}
                  >
                    {column}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {(file.preview || []).map((row, rowIndex) => (
                <TableRow hover key={`${file.file_id}-${rowIndex}`}>
                  {columns.map((column) => (
                    <TableCell className="!text-slate-600" key={column}>
                      {row[column] == null ? "" : String(row[column])}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              {!file.preview?.length && (
                <TableRow>
                  <TableCell
                    className="!py-8 !text-center !text-slate-500"
                    colSpan={Math.max(columns.length, 1)}
                  >
                    No preview rows are available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={file.rows || 0}
          disabled={isLoading}
          onPageChange={(_, nextPage) =>
            onPageChange(nextPage, rowsPerPage)
          }
          onRowsPerPageChange={(event) =>
            onPageChange(0, Number(event.target.value))
          }
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[25, 50, 100, 250]}
        />
      </DialogContent>
    </Dialog>
  );
});

export default FilePreviewDialog;
