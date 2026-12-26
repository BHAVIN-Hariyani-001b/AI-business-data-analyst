import { memo, useCallback, useEffect } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import DatasetFilesSection from "../../components/dashboard/files/DatasetFilesSection.jsx";
import PageHeading from "../../components/dashboard/PageHeading.jsx";
import { fetchUploadedFiles } from "../../features/files/filesThunk.js";

const AllFiles = memo(function AllFiles() {
  const dispatch = useDispatch();

  const loadFiles = useCallback(() => {
    dispatch(fetchUploadedFiles()).then((action) => {
      if (fetchUploadedFiles.rejected.match(action) && !action.meta.condition) {
        toast.error(
          action.payload || action.error.message || "Could not load files.",
          { id: "file-list-error" },
        );
      }
    });
  }, [dispatch]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  return (
    <>
      <PageHeading
        description="Browse and manage all CSV and Excel datasets in your workspace."
        eyebrow="Data sources"
        title="All files"
      />
      <DatasetFilesSection
        description="CSV and Excel datasets uploaded to your workspace"
        onRetry={loadFiles}
        title="All datasets"
      />
    </>
  );
});

export default AllFiles;
