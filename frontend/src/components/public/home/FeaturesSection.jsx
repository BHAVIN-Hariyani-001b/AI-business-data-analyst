import { memo } from "react";
import {
  LuCodeXml,
  LuFileText,
  LuFolderUp,
  LuSparkles,
  LuWandSparkles,
} from "react-icons/lu";
import { Reveal } from "./HomeMotion.jsx";

const workflow = [
  {
    step: "01",
    title: "Upload",
    description: "Bring in CSV and Excel files.",
    icon: LuFolderUp,
  },
  {
    step: "02",
    title: "Clean & explore",
    description: "Check quality and find patterns.",
    icon: LuWandSparkles,
  },
  {
    step: "03",
    title: "Ask with AI",
    description: "Explore questions in plain language.",
    icon: LuSparkles,
  },
  {
    step: "04",
    title: "Query with SQL",
    description: "Turn natural language into SQL.",
    icon: LuCodeXml,
  },
  {
    step: "05",
    title: "Report & export",
    description: "Share findings in useful formats.",
    icon: LuFileText,
  },
];

const capabilities = [
  {
    title: "CSV & Excel uploads",
    description:
      "Start with familiar spreadsheet files and bring your data into one analysis workspace.",
    icon: LuFolderUp,
    tone: "bg-indigo-50 text-indigo-600",
    examples: ["CSV", "XLS", "XLSX"],
  },
  {
    title: "Data cleaning & EDA",
    description:
      "Review missing values, duplicates, column types, and distributions before you draw conclusions.",
    icon: LuWandSparkles,
    tone: "bg-emerald-50 text-emerald-600",
    examples: ["Data quality", "Column profiles", "Patterns"],
  },
  {
    title: "AI data analyst",
    description:
      "Ask questions in everyday language and get help exploring your business data.",
    icon: LuSparkles,
    tone: "bg-violet-50 text-violet-600",
    examples: ["Ask a question", "Find trends", "Summarize"],
  },
  {
    title: "Natural language to SQL",
    description:
      "Describe what you need and translate the question into a SQL query for your data.",
    icon: LuCodeXml,
    tone: "bg-amber-50 text-amber-600",
    examples: ["Plain language", "SQL preview", "Query results"],
  },
  {
    title: "Reports & exports",
    description:
      "Turn analysis into a clear report and export results for your team.",
    icon: LuFileText,
    tone: "bg-sky-50 text-sky-600",
    examples: ["Data summary", "Shareable reports", "Export"],
  },
];

const FeaturesSection = memo(function FeaturesSection() {
  return (
    <>
      <section
        className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24"
        id="platform"
      >
        <Reveal className="mb-9 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[.15em] text-[#4F46E5]">
            How DataPilot works
          </span>
          <h2 className="mt-4 bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text font-display text-3xl font-bold leading-tight tracking-[-.035em] text-transparent sm:text-4xl">
            One clear path from raw data to useful answers.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Move through each step in one workspace, from your first spreadsheet
            to a report your team can use.
          </p>
        </Reveal>

        <Reveal>
          <ol
            aria-label="The DataPilot analysis process"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            {workflow.map(({ step, title, description, icon: Icon }) => (
              <li
                className="rounded-[22px] border border-white/90 bg-white/80 p-5 shadow-[0_12px_34px_rgba(15,23,42,0.055)] transition hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(15,23,42,0.1)]"
                key={step}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[.13em] text-slate-400">
                    Step {step}
                  </span>
                  <span className="grid size-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-base font-semibold tracking-tight text-slate-900">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-500">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 pb-24 sm:px-8 sm:pb-32"
        id="features"
      >
        <Reveal className="mb-10 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[.15em] text-[#4F46E5]">
            A complete analysis toolkit
          </span>
          <h2 className="mt-4 bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text font-display text-3xl font-bold leading-tight tracking-[-.035em] text-transparent sm:text-5xl">
            Every step has a place.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Bring your spreadsheets, understand what is inside, and prepare
            findings to share.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {capabilities.map(
            ({ title, description, icon: Icon, tone, examples }, index) => (
              <Reveal
                className={index === capabilities.length - 1 ? "xl:col-span-1" : ""}
                key={title}
              >
                <article className="h-full rounded-[24px] border border-white/90 bg-gradient-to-br from-white/95 to-slate-50/80 p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-indigo-500/20 hover:shadow-[0_22px_48px_rgba(15,23,42,0.11)]">
                  <span
                    className={`grid size-10 place-items-center rounded-xl ${tone}`}
                  >
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 min-h-[60px] text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                  <ul
                    aria-label={`${title} highlights`}
                    className="mt-5 flex flex-wrap gap-2 p-0"
                  >
                    {examples.map((example) => (
                      <li
                        className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[10px] font-medium text-slate-600"
                        key={example}
                      >
                        {example}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ),
          )}
        </div>
      </section>
    </>
  );
});

export default FeaturesSection;
