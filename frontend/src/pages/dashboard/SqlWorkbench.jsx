import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuCodeXml, LuDatabase, LuPlay } from "react-icons/lu";
import PageHeading from "../../components/dashboard/PageHeading.jsx";

const sampleQuery =
  "Show monthly revenue and order count for the last 12 months";

const SqlWorkbench = memo(function SqlWorkbench({ basePath = "" }) {
  const [request, setRequest] = useState(sampleQuery);
  return (
    <>
      <PageHeading
        description="Describe the question you want answered. A connected data service can translate it into SQL."
        eyebrow="Query assistant"
        title="Natural language to SQL"
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
        <section className="rounded-[22px] border border-slate-200/80 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-600">
              <LuCodeXml aria-hidden="true" size={19} />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Describe your query
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Use plain language to explain what you want to find.
              </p>
            </div>
          </div>
          <label
            className="mb-2 mt-7 block text-xs font-semibold text-slate-700"
            htmlFor="natural-query"
          >
            Your question
          </label>
          <textarea
            className="min-h-32 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
            id="natural-query"
            onChange={(event) => setRequest(event.target.value)}
            value={request}
          />
          <button
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-slate-300 px-4 text-xs font-semibold text-white"
            disabled
            title="Connect the query service to generate SQL"
            type="button"
          >
            <LuPlay aria-hidden="true" size={15} />
            Generate SQL
          </button>
          <p className="mt-3 text-[11px] leading-5 text-slate-400">
            SQL generation is unavailable until a query service and dataset are
            connected.
          </p>
        </section>

        <section className="overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-950">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <LuDatabase aria-hidden="true" size={15} />
              SQL preview
            </div>
            <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] text-slate-400">
              SQL
            </span>
          </div>
          <div className="min-h-52 p-5">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Example output · not generated
            </p>
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-6 text-indigo-200">
              <code>{`SELECT
  DATE_TRUNC('month', order_date) AS month,
  SUM(revenue) AS total_revenue,
  COUNT(*) AS order_count
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '12 months'
GROUP BY month
ORDER BY month;`}</code>
            </pre>
          </div>
          <div className="border-t border-white/10 px-5 py-4 text-[11px] leading-5 text-slate-400">
            Add a dataset to connect your schema and enable query generation.
            <Link
              className="ml-1 inline-flex items-center gap-1 font-semibold text-indigo-300 hover:text-white"
              to={`${basePath}/upload`}
            >
              Upload data <LuArrowRight aria-hidden="true" size={12} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
});

export default SqlWorkbench;
