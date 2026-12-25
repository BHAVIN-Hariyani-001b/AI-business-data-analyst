import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CheckTickCircleIcon,
  DatabaseIcon,
  File02Icon,
  GraphTrendLineUpwardIcon,
  InformationCircleIcon,
  MultipleCrossCancelCircleIcon,
  UploadUpIcon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { Button, CircularProgress } from "@mui/material";
import toast from "react-hot-toast";
import PageHeading from "../../components/dashboard/PageHeading.jsx";
import FilePreviewDialog from "../../components/dashboard/files/FilePreviewDialog.jsx";
import UploadedFilesTable from "../../components/dashboard/files/UploadedFilesTable.jsx";
import {
  clearUploadError,
  closeFilePreview,
} from "../../features/files/filesSlice.js";
import {
  fetchFilePreview,
  fetchUploadedFiles,
  uploadFile,
} from "../../features/files/filesThunk.js";

const acceptedExtensions = [".csv", ".xlsx"];

const UploadData = memo(function UploadData() {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const {
    files,
    previews,
    previewStatus,
    activePreviewId,
    listStatus,
    uploadStatus,
    listError,
  } = useSelector((state) => state.filesSlice);

  const loadFiles = useCallback(() => {
    dispatch(fetchUploadedFiles()).then((action) => {
      if (fetchUploadedFiles.rejected.match(action) && !action.meta.condition) {
        toast.error(action.payload || action.error.message || "Could not load files.", {
          id: "file-list-error",
        });
      }
    });
  }, [dispatch]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const selectFile = useCallback((nextFile) => {
    if (!nextFile) return;
    const extension = `.${nextFile.name.split(".").pop().toLowerCase()}`;
    if (!acceptedExtensions.includes(extension)) {
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      toast.error("Choose a CSV or XLSX file.", { id: "file-type-error" });
      return;
    }

    dispatch(clearUploadError());
    setFile(nextFile);
  }, [dispatch]);

  const handleFileChange = useCallback(
    (event) => selectFile(event.target.files?.[0]),
    [selectFile],
  );

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault();
      setIsDragging(false);
      selectFile(event.dataTransfer.files?.[0]);
    },
    [selectFile],
  );

  const clearFile = useCallback(() => {
    setFile(null);
    dispatch(clearUploadError());
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [dispatch]);

  const handleUpload = useCallback(async () => {
    if (!file || uploadStatus === "loading") return;
    try {
      const result = await dispatch(uploadFile(file)).unwrap();
      toast.success(`${result.file_name || file.name} uploaded successfully.`, {
        id: "file-upload-success",
      });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (result.file_id) {
        dispatch(
          fetchFilePreview({
            fileId: result.file_id,
            skip: 0,
            limit: 100,
          }),
        );
      }
      loadFiles();
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : error?.message || "File upload failed.",
        {
        id: "file-upload-error",
        },
      );
    }
  }, [dispatch, file, loadFiles, uploadStatus]);

  const activePreview = activePreviewId ? previews[activePreviewId] : null;
  const openFile = useCallback((fileId) => {
    dispatch(fetchFilePreview({ fileId })).then((action) => {
      if (fetchFilePreview.rejected.match(action)) {
        toast.error(
          action.payload || action.error.message || "Could not open this file.",
          { id: `file-preview-${fileId}` },
        );
      }
    });
  }, [dispatch]);
  const changePreviewPage = useCallback((page, limit) => {
    if (!activePreviewId) return;
    dispatch(
      fetchFilePreview({
        fileId: activePreviewId,
        skip: page * limit,
        limit,
      }),
    ).then((action) => {
      if (fetchFilePreview.rejected.match(action)) {
        toast.error(
          action.payload ||
            action.error.message ||
            "Could not load this part of the file.",
          { id: `file-preview-${activePreviewId}` },
        );
      }
    });
  }, [activePreviewId, dispatch]);
  const formattedSize = file
    ? file.size < 1024 * 1024
      ? `${Math.max(1, Math.round(file.size / 1024))} KB`
      : `${(file.size / (1024 * 1024)).toFixed(1)} MB`
    : "";

  return (
    <>
      <PageHeading
        description="Upload CSV or XLSX datasets, then open any dataset to inspect its data."
        eyebrow="Data sources"
        title="Upload your data"
      />

      <section className="mx-auto max-w-3xl rounded-[22px] border border-slate-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.03)] sm:p-8">
        <div
          className={`flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-9 text-center transition-colors ${
            isDragging
              ? "border-indigo-400 bg-indigo-50/70"
              : "border-slate-300 bg-slate-50/60"
          }`}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={() => setIsDragging(false)}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <span className="grid size-14 place-items-center rounded-2xl bg-indigo-100 text-indigo-600">
            <PikaIcon aria-hidden="true" icon={UploadUpIcon} size={25} />
          </span>
          <h3 className="mt-4 text-sm font-semibold text-slate-900">
            Drop your file here, or browse
          </h3>
          <p className="mt-1.5 text-xs text-slate-500">
            Supported formats: CSV and XLSX
          </p>
          <input
            accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            className="sr-only"
            onChange={handleFileChange}
            ref={fileInputRef}
            type="file"
          />
          <button
            className="mt-5 inline-flex min-h-10 items-center justify-center rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            onClick={() => fileInputRef.current?.click()}
            type="button"
          >
            Browse files
          </button>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-slate-400">
            <PikaIcon
              aria-hidden="true"
              icon={InformationCircleIcon}
              size={13}
            />
            Datasets are securely processed by your workspace API.
          </p>
        </div>

        {file && (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
              <PikaIcon aria-hidden="true" icon={File02Icon} size={19} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                {file.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{formattedSize}</p>
            </div>
            <PikaIcon
              aria-label="File selected"
              className="shrink-0 text-emerald-600"
              icon={CheckTickCircleIcon}
              size={17}
            />
            <button
              aria-label="Remove selected file"
              className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              onClick={clearFile}
              type="button"
            >
              <PikaIcon
                aria-hidden="true"
                icon={MultipleCrossCancelCircleIcon}
                size={16}
              />
            </button>
            <Button
              className="!w-full !normal-case sm:!ml-auto sm:!w-auto"
              disabled={uploadStatus === "loading"}
              onClick={handleUpload}
              startIcon={
                uploadStatus === "loading" ? (
                  <CircularProgress color="inherit" size={15} />
                ) : (
                  <PikaIcon
                    aria-hidden="true"
                    icon={UploadUpIcon}
                    size={16}
                  />
                )
              }
              variant="contained"
            >
              {uploadStatus === "loading" ? "Uploading..." : "Upload file"}
            </Button>
          </div>
        )}
      </section>

      <section className="mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-3">
        {[
          {
            title: "Select a file",
            description: "Choose a CSV or XLSX spreadsheet.",
            icon: UploadUpIcon,
          },
          {
            title: "Upload securely",
            description: "Your file is sent to the workspace API.",
            icon: DatabaseIcon,
          },
          {
            title: "Explore your data",
            description: "Open the preview and inspect the rows.",
            icon: GraphTrendLineUpwardIcon,
          },
        ].map(({ title, description, icon }) => (
          <div
            className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4"
            key={title}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
              <PikaIcon aria-hidden="true" icon={icon} size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="text-xs font-semibold text-slate-800">{title}</h3>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </section>

      <UploadedFilesTable
        error={Boolean(listError)}
        files={files}
        isLoading={listStatus === "loading" || listStatus === "idle"}
        onOpen={openFile}
        onRetry={loadFiles}
        previewStatus={previewStatus}
      />
      <FilePreviewDialog
        file={activePreview}
        isLoading={
          activePreviewId
            ? previewStatus[activePreviewId] === "loading"
            : false
        }
        onPageChange={changePreviewPage}
        onClose={() => dispatch(closeFilePreview())}
      />
    </>
  );
});

export default UploadData;
