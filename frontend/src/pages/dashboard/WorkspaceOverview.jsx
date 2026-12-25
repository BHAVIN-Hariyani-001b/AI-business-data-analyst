import { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCodeXml,
  LuFileText,
  LuFolderUp,
  LuSparkles,
  LuWandSparkles,
} from "react-icons/lu";
import PageHeading from "../../components/dashboard/PageHeading.jsx";

const tools = [
  {
    title: "Bring in your data",
    description: "Start with a CSV or Excel workbook.",
    to: "upload",
    icon: LuFolderUp,
    tone: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Clean & explore",
    description: "Prepare columns and inspect patterns.",
    to: "cleaning",
    icon: LuWandSparkles,
    tone: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Ask your data",
    description: "Explore questions with an AI analyst.",
    to: "ai-analyst",
    icon: LuSparkles,
    tone: "bg-violet-50 text-violet-600",
  },
  {
    title: "Write a SQL query",
    description: "Turn a plain-language question into SQL.",
    to: "sql",
    icon: LuCodeXml,
    tone: "bg-amber-50 text-amber-600",
  },
];

const WorkspaceOverview = memo(function WorkspaceOverview({ isAdmin = false }) {
  const basePath = isAdmin ? "/admin" : "";
  const quickLinks = useMemo(
    () => tools.map((tool) => ({ ...tool, to: `${basePath}/${tool.to}` })),
    [basePath],
  );

  return (
    <>
      <PageHeading
        description={
          isAdmin
            ? "Manage your workspace and access the data analysis tools."
            : "Your data analysis workspace is ready. Start by adding a dataset."
        }
        eyebrow={isAdmin ? "Workspace administration" : "Your workspace"}
        title={isAdmin ? "Admin overview" : "Make your data useful"}
        action={
          <Link
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            to={`${basePath}/upload`}
          >
            <LuFolderUp aria-hidden="true" size={17} />
            Upload data
          </Link>
        }
      />

      <section className="relative overflow-hidden rounded-[24px] bg-slate-950 px-6 py-7 text-white sm:px-9 sm:py-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-24 size-72 rounded-full bg-indigo-500/25 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-indigo-100">
            <LuSparkles aria-hidden="true" size={14} />
            Your next insight starts here
          </span>
          <h3 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-[38px]">
            From spreadsheet to a clearer decision.
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
            Upload a data file, prepare it for analysis, and build reports from
            one focused workspace.
          </p>
          <Link
            className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 transition hover:bg-indigo-50"
            to={`${basePath}/upload`}
          >
            Add your first dataset <LuArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-8 hidden h-[82%] w-[28%] items-end gap-3 opacity-60 md:flex"
        >
          {[32, 54, 43, 74, 61, 93, 70, 100].map((height, index) => (
            <span
              className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600/30 to-indigo-300/80"
              key={index}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </section>

      <section className="mt-9">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-[-0.025em] text-slate-900">
              Your toolkit
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Everything you need to move from raw data to useful answers.
            </p>
          </div>
          <Link
            className="hidden items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 sm:inline-flex"
            to={`${basePath}/reports`}
          >
            View reports <LuArrowRight aria-hidden="true" size={14} />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickLinks.map(({ title, description, to, icon: Icon, tone }) => (
            <Link
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
              key={to}
              to={to}
            >
              <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
                <Icon aria-hidden="true" size={19} />
              </span>
              <span className="mt-4 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-900">
                  {title}
                </span>
                <LuArrowRight
                  aria-hidden="true"
                  className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600"
                  size={16}
                />
              </span>
              <span className="mt-1.5 block text-xs leading-5 text-slate-500">
                {description}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Recent datasets
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Your imported files will appear here.
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-slate-50 text-slate-500">
              <LuFolderUp aria-hidden="true" size={17} />
            </span>
          </div>
          <div className="mt-6 flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-5 text-center">
            <p className="text-sm font-medium text-slate-700">No datasets yet</p>
            <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">
              Import a spreadsheet to unlock cleaning, exploration, and
              reporting tools.
            </p>
            <Link
              className="mt-3 text-xs font-bold text-indigo-600 hover:text-indigo-700"
              to={`${basePath}/upload`}
            >
              Upload a file
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Reports
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Build and export a report when ready.
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-amber-50 text-amber-600">
              <LuFileText aria-hidden="true" size={17} />
            </span>
          </div>
          <div className="mt-6 flex min-h-32 flex-col items-center justify-center rounded-xl bg-amber-50/50 px-5 text-center">
            <p className="text-sm font-medium text-slate-800">
              Your report space is clear
            </p>
            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
              Reports can be generated after you add and explore a dataset.
            </p>
            <Link
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
              to={`${basePath}/reports`}
            >
              Explore reports <LuArrowRight aria-hidden="true" size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
});

export default WorkspaceOverview;
