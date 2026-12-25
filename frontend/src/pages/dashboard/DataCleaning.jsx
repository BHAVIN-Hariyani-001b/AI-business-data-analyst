import { memo } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCheck,
  LuClipboardCheck,
  LuColumns3,
  LuEraser,
  LuScanSearch,
} from "react-icons/lu";
import PageHeading from "../../components/dashboard/PageHeading.jsx";

const checks = [
  {
    title: "Missing values",
    description: "Find incomplete rows and choose how to handle them.",
    icon: LuScanSearch,
  },
  {
    title: "Duplicate records",
    description: "Spot repeated rows before they affect your analysis.",
    icon: LuClipboardCheck,
  },
  {
    title: "Column formatting",
    description: "Review column types, names, and value consistency.",
    icon: LuColumns3,
  },
  {
    title: "Clean data",
    description: "Prepare a consistent dataset for exploration.",
    icon: LuEraser,
  },
];

const DataCleaning = memo(function DataCleaning({ basePath = "" }) {
  return (
    <>
      <PageHeading
        description="Review data quality and prepare a dataset before analysis."
        eyebrow="Data preparation"
        title="Clean & explore"
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_0.78fr]">
        <section className="rounded-[22px] border border-slate-200/80 bg-white p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
              <LuClipboardCheck aria-hidden="true" size={19} />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Data quality checks
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a dataset to run checks and view its profile.
              </p>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {checks.map(({ title, description, icon: Icon }) => (
              <div
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3.5"
                key={title}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-50 text-slate-500">
                  <Icon aria-hidden="true" size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-slate-800">
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-slate-500">
                    {description}
                  </p>
                </div>
                <LuCheck
                  aria-hidden="true"
                  className="shrink-0 text-slate-300"
                  size={16}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="flex min-h-[340px] flex-col items-center justify-center rounded-[22px] border border-dashed border-slate-300 bg-white px-6 py-9 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
            <LuScanSearch aria-hidden="true" size={21} />
          </span>
          <h3 className="mt-4 text-sm font-semibold text-slate-900">
            No dataset selected
          </h3>
          <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
            Upload a spreadsheet to see column summaries, distributions, and
            data-quality results here.
          </p>
          <Link
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
            to={`${basePath}/upload`}
          >
            Upload a dataset <LuArrowRight aria-hidden="true" size={15} />
          </Link>
        </section>
      </div>
      <p className="mt-5 text-center text-[11px] leading-5 text-slate-400">
        Cleaning and EDA results will be available when a dataset-processing
        service is connected.
      </p>
    </>
  );
});

export default DataCleaning;
