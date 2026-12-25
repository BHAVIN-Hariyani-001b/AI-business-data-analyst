import { memo, useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowUpRight,
  LuBot,
  LuMessageSquareText,
  LuSparkles,
} from "react-icons/lu";
import PageHeading from "../../components/dashboard/PageHeading.jsx";

const prompts = [
  "What are the main trends in this data?",
  "Are there any unusual changes?",
  "Summarize the key takeaways",
];

const AIAnalyst = memo(function AIAnalyst({ basePath = "" }) {
  const [question, setQuestion] = useState("");
  const fillPrompt = useCallback((prompt) => setQuestion(prompt), []);

  return (
    <>
      <PageHeading
        description="Ask questions about your data and explore answers in plain language."
        eyebrow="AI assistant"
        title="Your AI analyst"
      />
      <section className="mx-auto flex min-h-[520px] max-w-4xl flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-7">
          <span className="grid size-10 place-items-center rounded-xl bg-violet-50 text-violet-600">
            <LuBot aria-hidden="true" size={20} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              DataPilot analyst
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              AI analysis is not connected yet
            </p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">
            <span className="size-1.5 rounded-full bg-slate-400" />
            Offline
          </span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 text-center">
          <span className="grid size-14 place-items-center rounded-[18px] bg-violet-50 text-violet-600">
            <LuMessageSquareText aria-hidden="true" size={25} />
          </span>
          <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-slate-900">
            What would you like to understand?
          </h3>
          <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
            Add a dataset and connect an AI provider to ask questions, uncover
            patterns, and get clear summaries.
          </p>
          <div className="mt-6 flex max-w-xl flex-wrap justify-center gap-2">
            {prompts.map((prompt) => (
              <button
                className="rounded-full border border-slate-200 px-3 py-2 text-[11px] text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                key={prompt}
                onClick={() => fillPrompt(prompt)}
                type="button"
              >
                {prompt}
              </button>
            ))}
          </div>
          <Link
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            to={`${basePath}/upload`}
          >
            Start with a dataset <LuArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </div>
        <form
          className="border-t border-slate-100 p-4 sm:px-6"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-2">
            <textarea
              aria-label="Ask your data analyst"
              className="max-h-28 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-xs text-slate-700 outline-none placeholder:text-slate-400"
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask a question about your data..."
              value={question}
            />
            <button
              aria-label="Send question (unavailable)"
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-slate-300 text-white"
              disabled
              title="Connect an AI provider to send questions"
              type="submit"
            >
              <LuSparkles aria-hidden="true" size={17} />
            </button>
          </div>
          <p className="mt-2 text-center text-[10px] text-slate-400">
            Connect an AI provider to enable analysis. Prompt suggestions only
            fill the input.
          </p>
        </form>
      </section>
    </>
  );
});

export default AIAnalyst;
