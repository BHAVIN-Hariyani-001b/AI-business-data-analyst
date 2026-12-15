import { BulbOnIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { Link } from "react-router-dom";
import { Reveal } from "./HomeMotion.jsx";

function AboutSection() {
  return (
    <section
      className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-24 sm:px-8 lg:grid-cols-2 lg:gap-20"
      id="about"
    >
      <Reveal>
        <div className="relative mx-auto grid min-h-[400px] w-full max-w-lg place-items-center">
          <div className="absolute size-[300px] rounded-full border border-indigo-600/15 sm:size-[380px]" />
          <div className="absolute size-[360px] rounded-full border border-dashed border-indigo-600/20 sm:size-[440px]" />
          <div className="relative z-10 w-[min(100%,340px)] rounded-[26px] border border-white/90 bg-white/75 p-7 shadow-[0_16px_42px_rgba(15,23,42,0.07)] backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(15,23,42,0.14)] sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-2xl border border-indigo-600/15 bg-gradient-to-br from-indigo-50 to-indigo-100/80 text-indigo-600 shadow-[inset_0_1px_rgba(255,255,255,0.9),0_8px_18px_rgba(79,70,229,0.1)]">
                <PikaIcon aria-hidden="true" icon={BulbOnIcon} size={22} />
              </span>
              <span className="rounded-full border border-slate-400/20 bg-white/70 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[.1em] text-slate-500">Our principle</span>
            </div>
            <h3 className="mt-7 font-display text-2xl font-semibold leading-[1.15] tracking-tight text-[#0F172A]">
              Data should create <span className="bg-gradient-to-r from-indigo-600 to-teal-600 bg-clip-text text-transparent">clarity</span>, not complexity.
            </h3>
            <p className="mt-6 flex items-center gap-2.5 border-t border-slate-200/80 pt-4 text-xs text-slate-500">
              <span className="size-1.5 rounded-full bg-[#10B981]" />
              The DataPilot point of view
            </p>
          </div>
        </div>
      </Reveal>
      <Reveal className="max-w-xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-600/15 bg-white/75 px-3 py-2 text-[11px] font-semibold uppercase tracking-[.09em] text-indigo-600 shadow-sm">
          <span className="size-1.5 rounded-full bg-[#4F46E5]" />
          About DataPilot BI
        </span>
        <h2 className="mt-5 bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-600 bg-clip-text font-display text-3xl font-bold leading-[1.12] tracking-[-.04em] text-transparent sm:text-4xl">
          Good decisions start with a clear view.
        </h2>
        <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-600">
          Useful business intelligence shouldn’t be reserved for analysts or
          buried in complicated reports. DataPilot BI is being built to make
          data approachable, collaborative, and helpful in the everyday work
          of growing a business.
        </p>
        <p className="mt-3 max-w-lg text-[15px] leading-7 text-slate-600">
          Our goal is simple: give teams the confidence to understand what is
          happening and choose their next step with purpose.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full border border-slate-200/90 bg-white/70 px-3 py-2 text-[11px] font-medium text-slate-600 shadow-sm">Clarity first</span>
          <span className="rounded-full border border-slate-200/90 bg-white/70 px-3 py-2 text-[11px] font-medium text-slate-600 shadow-sm">Team-ready</span>
          <span className="rounded-full border border-slate-200/90 bg-white/70 px-3 py-2 text-[11px] font-medium text-slate-600 shadow-sm">Built for action</span>
        </div>
        <Link
          to="/register"
          className="mt-6 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-gradient-to-r from-[#655beb] to-indigo-600 px-5 py-3 text-center text-sm font-semibold leading-snug text-white shadow-[0_10px_24px_rgba(79,70,229,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(79,70,229,0.3)]"
        >
          Find your next insight <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
    </section>
  );
}

export default AboutSection;
