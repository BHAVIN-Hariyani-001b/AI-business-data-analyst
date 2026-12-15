import { DatabaseIcon, Share01Icon, SparkleAi01Icon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { Reveal } from "./HomeMotion.jsx";

const workflow = [
  ["01", DatabaseIcon, "Connect", "Bring your business data into one workspace."],
  ["02", SparkleAi01Icon, "Explore", "Ask clearer questions and spot useful patterns."],
  ["03", Share01Icon, "Share", "Give your team a view they can act on."],
];

const dataExamples = ["CSV", "Spreadsheets", "PostgreSQL", "Sales", "Marketing", "Operations", "S3"];
const chartBarHeights = ["h-[37%]", "h-[54%]", "h-[46%]", "h-[72%]", "h-[63%]", "h-[83%]", "h-full", "h-[78%]", "h-[92%]"];
const featureCardClass =
  "h-full overflow-hidden rounded-[26px] border border-white/90 bg-gradient-to-br from-white/90 to-slate-50/75 p-7 shadow-[0_16px_42px_rgba(15,23,42,0.07)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-500/25 hover:shadow-[0_26px_56px_rgba(15,23,42,0.13)]";

function FeaturesSection() {
  return (
    <>
      <section
        className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-24"
        id="platform"
      >
        <Reveal className="mb-9 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[.15em] text-[#4F46E5]">
            The DataPilot platform
          </span>
          <h2 className="mt-4 bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text font-display text-3xl font-bold leading-tight tracking-[-.035em] text-transparent sm:text-4xl">
            From business data to confident next steps.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Connect the data you already have, explore what it means, then share insights your team can use.
          </p>
        </Reveal>
        <Reveal>
          <ol className="grid gap-4 sm:grid-cols-3" aria-label="How DataPilot BI works">
            {workflow.map(([number, icon, title, description]) => (
              <li key={number}>
                <article className={`relative h-full overflow-hidden rounded-[26px] border border-white/90 bg-[radial-gradient(ellipse_at_100%_0%,rgba(99,102,241,0.09),transparent_55%),linear-gradient(145deg,rgba(255,255,255,0.9),rgba(248,250,252,0.72))] p-5 shadow-[0_16px_42px_rgba(15,23,42,0.07)] transition hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(15,23,42,0.11)] sm:p-6`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[.12em] text-slate-500">Step {number}</span>
                    <span className="grid size-12 place-items-center rounded-2xl border border-indigo-600/15 bg-gradient-to-br from-indigo-50 to-indigo-100/70 text-indigo-600 shadow-[inset_0_1px_rgba(255,255,255,0.9),0_6px_16px_rgba(79,70,229,0.08)] transition hover:-translate-y-0.5">
                      <PikaIcon aria-hidden="true" icon={icon} size={21} />
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#0F172A]">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">{description}</p>
                </article>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-8 sm:py-32" id="features">
        <Reveal className="mb-14 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[.15em] text-[#4F46E5]">
            A clearer way to work
          </span>
          <h2 className="mt-4 bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text font-display text-3xl font-bold leading-tight tracking-[-.035em] text-transparent sm:text-5xl">
            From “what happened?” to “what should we do next?”
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            One workspace to connect your data, explore it in plain language,
            and share what you find.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <article className={featureCardClass}>
              <h3 className="flex items-center gap-3 font-display text-xl font-semibold text-[#0F172A]">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                  <PikaIcon aria-hidden="true" icon={DatabaseIcon} size={19} />
                </span>
                Bring your data together
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                Start from the files and data sources your team already works with.
              </p>
              <ul className="mt-7 flex flex-wrap gap-2.5 p-0" aria-label="Example data sources">
                {dataExamples.map((source) => (
                  <li key={source} className="rounded-full border border-slate-200 bg-slate-100 px-4 py-[7px] text-xs whitespace-nowrap text-slate-600 transition hover:-translate-y-0.5 hover:border-indigo-500/25 hover:bg-indigo-50 hover:text-indigo-700">{source}</li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2">
            <article className={featureCardClass}>
              <h3 className="flex items-center gap-3 font-display text-xl font-semibold text-[#0F172A]">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                  <PikaIcon aria-hidden="true" icon={SparkleAi01Icon} size={19} />
                </span>
                Ask better questions
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore patterns in everyday language.
              </p>
              <div className="mt-6 space-y-2 text-xs">
                <p className="max-w-[92%] rounded-[14px] bg-slate-100 px-3 py-[9px] leading-[1.45] text-slate-700">Why did sales dip in March?</p>
                <p className="ml-auto max-w-[92%] rounded-[14px] bg-indigo-600/10 px-3 py-[9px] leading-[1.45] text-indigo-800">Compare the month with the previous quarter.</p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-6">
            <article className={`${featureCardClass} flex flex-col gap-8 md:flex-row md:items-end md:justify-between`}>
              <div className="max-w-md">
                <h3 className="flex items-center gap-3 font-display text-xl font-semibold text-[#0F172A]">
                  <span className="grid size-9 place-items-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                    <PikaIcon aria-hidden="true" icon={Share01Icon} size={19} />
                  </span>
                  Share what matters
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Turn useful findings into focused dashboards your team can understand and act on.
                </p>
              </div>
              <div className="flex h-24 items-end gap-2" aria-hidden="true">
                {chartBarHeights.map((height, index) => (
                  <i
                    key={index}
                    className={`w-6 origin-bottom animate-pulse rounded-t-md bg-gradient-to-t from-indigo-600 to-indigo-300 ${height}`}
                  />
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default FeaturesSection;
