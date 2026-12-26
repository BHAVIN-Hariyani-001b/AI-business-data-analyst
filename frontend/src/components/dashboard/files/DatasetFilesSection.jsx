import { memo, useCallback, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import FilePreviewDialog from "./FilePreviewDialog.jsx";
import UploadedFilesTable from "./UploadedFilesTable.jsx";
import { closeFilePreview } from "../../../features/files/filesSlice.js";
import {
  fetchFilePreview,
  removeUploadedFile,
} from "../../../features/files/filesThunk.js";

const getUploadTime = (file) => {
  const timestamp = Date.parse(file.uploaded_at);
  return Number.isFinite(timestamp) ? timestamp : 0;
};

const DatasetFilesSection = memo(function DatasetFilesSection({
  fileLimit,
  title,
  description,
  onRetry,
}) {
  const dispatch = useDispatch();
  const {
    files,
    previews,
    previewStatus,
    activePreviewId,
    listStatus,
    listError,
    deleteStatus,
  } = useSelector((state) => state.filesSlice);

  useEffect(
    () => () => {
      dispatch(closeFilePreview());
    },
    [dispatch],
  );

  const visibleFiles = useMemo(() => {
    if (!fileLimit) return files;
    return [...files]
      .sort((left, right) => getUploadTime(right) - getUploadTime(left))
      .slice(0, fileLimit);
  }, [fileLimit, files]);

  const openFile = useCallback(
    (fileId) => {
      dispatch(fetchFilePreview({ fileId })).then((action) => {
        if (fetchFilePreview.rejected.match(action)) {
          toast.error(
            action.payload || action.error.message || "Could not open this file.",
            { id: `file-preview-${fileId}` },
          );
        }
      });
    },
    [dispatch],
  );

  const deleteFile = useCallback(
    async (fileId) => {
      try {
        await dispatch(removeUploadedFile(fileId)).unwrap();
        toast.success("Dataset deleted successfully.", {
          id: `file-delete-${fileId}`,
        });
        return true;
      } catch (error) {
        toast.error(
          typeof error === "string"
            ? error
            : error?.message || "Could not delete this file.",
          { id: `file-delete-${fileId}` },
        );
        return false;
      }
    },
    [dispatch],
  );

  const changePreviewPage = useCallback(
    (page, limit) => {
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
    },
    [activePreviewId, dispatch],
  );

  const activePreview = activePreviewId ? previews[activePreviewId] : null;

  return (
    <>
      <UploadedFilesTable
        deleteStatus={deleteStatus}
        description={description}
        error={Boolean(listError)}
        files={visibleFiles}
        isLoading={listStatus === "loading" || listStatus === "idle"}
        onDelete={deleteFile}
        onOpen={openFile}
        onRetry={onRetry}
        previewStatus={previewStatus}
        title={title}
        totalFileCount={files.length}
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

export default DatasetFilesSection;
