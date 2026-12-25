import { CheckTickCircleIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { Link } from "react-router-dom";
import DashboardPreview from "./DashboardPreview.jsx";
import { Reveal } from "./HomeMotion.jsx";

function HeroSection() {
  return (
    <section className="relative isolate mx-auto grid max-w-7xl items-center gap-10 overflow-hidden px-4 py-14 sm:px-8 lg:min-h-[700px] lg:grid-cols-[.95fr_1.05fr] lg:py-10">
      <div
        aria-hidden="true"
        className="home-hero-glow pointer-events-none absolute -right-24 top-4 -z-10 size-[min(70vw,560px)] rounded-full bg-indigo-400/10 blur-3xl"
      />
      <Reveal className="relative z-10 max-w-2xl">
        <span className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-indigo-600/20 bg-white/80 px-3 text-xs font-medium text-indigo-600 backdrop-blur">
          <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
          Business intelligence, made more human
        </span>
        <h1 className="mt-7 max-w-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-600 bg-clip-text font-display text-[clamp(2.8rem,6.2vw,4.8rem)] font-bold leading-[1.02] tracking-[-.04em] text-transparent">
          Make your data
          <br />
          <span className="text-[#4F46E5]">move you forward.</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
          Upload CSV and Excel files, clean and explore your data, ask
          questions with AI or natural-language SQL, then share reports your
          team can act on.
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#655beb] to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(79,70,229,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(79,70,229,0.42)]"
          >
            Start analyzing data <span aria-hidden="true">→</span>
          </Link>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-indigo-500/10 hover:text-indigo-600"
          >
            See the process
          </a>
        </div>
        <p className="mt-8 flex items-center gap-2 text-xs text-slate-500">
          <span className="grid size-5 place-items-center rounded-full bg-[#10B981]/10 text-[#10B981]">
            <PikaIcon aria-hidden="true" icon={CheckTickCircleIcon} size={15} />
          </span>
          Clear insights for teams of every size
        </p>
      </Reveal>
      <Reveal className="relative z-10 delay-150">
        <div className="home-preview-float">
          <DashboardPreview />
        </div>
      </Reveal>
    </section>
  );
}

export default HeroSection;
