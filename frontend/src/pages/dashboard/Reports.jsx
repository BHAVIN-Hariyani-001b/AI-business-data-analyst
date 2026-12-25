import { memo } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuFileDown,
  LuFileText,
  LuPresentation,
  LuTable2,
} from "react-icons/lu";
import PageHeading from "../../components/dashboard/PageHeading.jsx";

const reportOptions = [
  {
    title: "Data summary",
    description: "A concise overview of dataset structure and quality.",
    icon: LuTable2,
  },
  {
    title: "Exploration report",
    description: "Key distributions, patterns, and analysis notes.",
    icon: LuFileText,
  },
  {
    title: "Presentation",
    description: "A shareable summary for your team and stakeholders.",
    icon: LuPresentation,
  },
];

const Reports = memo(function Reports({ basePath = "" }) {
  return (
    <>
      <PageHeading
        description="Create a shareable summary of your analysis and export it for your team."
        eyebrow="Share your findings"
        title="Reports & exports"
      />
      <section className="rounded-[22px] border border-slate-200/80 bg-white p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-600">
            <LuFileText aria-hidden="true" size={19} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Choose a report
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Report generation becomes available once you have analysis
              results.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {reportOptions.map(({ title, description, icon: Icon }) => (
            <article
              className="rounded-2xl border border-slate-200 p-4"
              key={title}
            >
              <span className="grid size-9 place-items-center rounded-lg bg-slate-50 text-slate-600">
                <Icon aria-hidden="true" size={17} />
              </span>
              <h4 className="mt-4 text-xs font-semibold text-slate-800">
                {title}
              </h4>
              <p className="mt-1.5 min-h-10 text-[11px] leading-5 text-slate-500">
                {description}
              </p>
              <button
                className="mt-4 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-lg bg-slate-100 text-xs font-semibold text-slate-400"
                disabled
                title="A dataset and analysis results are required"
                type="button"
              >
                <LuFileDown aria-hidden="true" size={15} />
                Generate & export
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-5 flex flex-col items-center rounded-[22px] border border-dashed border-slate-300 bg-white px-6 py-9 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
          <LuFileDown aria-hidden="true" size={21} />
        </span>
        <h3 className="mt-4 text-sm font-semibold text-slate-900">
          No reports to export
        </h3>
        <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
          Upload and explore a dataset first. Report generation and file export
          require the connected analysis service.
        </p>
        <Link
          className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          to={`${basePath}/upload`}
        >
          Upload a dataset <LuArrowRight aria-hidden="true" size={14} />
        </Link>
      </section>
    </>
  );
});

export default Reports;
