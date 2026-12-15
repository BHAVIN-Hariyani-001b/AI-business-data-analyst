import { SparkleAi01Icon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";

function DashboardPreview() {
  const metrics = [
    ["Revenue", "$84,290", "+12.8%"],
    ["New customers", "1,248", "+8.3%"],
  ];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="relative mx-auto w-full max-w-[580px] py-10">
    <div className="pointer-events-none absolute inset-[10%_6%] rounded-full bg-indigo-500/10 blur-3xl" aria-hidden="true" />
    <div className="relative z-10 rounded-[26px] border border-white/90 bg-white/75 p-5 shadow-[0_16px_42px_rgba(15,23,42,0.07)] backdrop-blur-2xl transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)] sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Sample workspace</p>
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">Business pulse</h2>
          </div>
          <span className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] text-slate-500">This month</span>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-3">
          {metrics.map(([label, value, change]) => (
            <div key={label} className="rounded-[18px] border border-white/90 bg-white/70 p-3.5 shadow-[0_6px_18px_rgba(15,23,42,0.035)] backdrop-blur-[10px] transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-[11px] text-slate-500">{label}</span>
              <div className="mt-1 flex items-end justify-between gap-2">
                <strong className="font-display text-xl font-semibold text-[#0F172A] sm:text-2xl">{value}</strong>
                <span className="mb-1 rounded-full bg-[#10B981]/10 px-2 py-0.5 text-[10px] font-semibold text-[#10B981]">
                  {change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[18px] border border-white/90 bg-white/70 p-4 shadow-[0_6px_18px_rgba(15,23,42,0.035)] backdrop-blur-[10px]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium text-[#0F172A]">Revenue over time</p>
            <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <i className="size-2 rounded-full bg-[#4F46E5]" /> Revenue
            </span>
          </div>
          <div className="relative h-36 pl-8">
            <div className="absolute inset-y-0 left-0 flex flex-col justify-between pb-5 text-[9px] text-slate-500">
              <span>$90k</span><span>$60k</span><span>$30k</span><span>$0</span>
            </div>
            <div className="absolute inset-x-0 bottom-6 top-1 flex flex-col justify-between" aria-hidden="true">
              {[0, 1, 2, 3].map((line) => (
                <i key={line} className="border-t border-slate-200" />
              ))}
            </div>
            <svg
              className="relative h-[calc(100%-20px)] w-full overflow-visible"
              viewBox="0 0 440 142"
              role="img"
              aria-label="Sample revenue trending upward over six months"
            >
              <defs>
                <linearGradient id="dp-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4F46E5" stopOpacity=".2" />
                  <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="dp-stroke" x1="0" x2="1">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#818CF8" />
                </linearGradient>
              </defs>
              <path
                className="fill-[url(#dp-fill)] opacity-30"
                d="M4 115C29 108 39 104 67 106S102 91 129 96s40-28 68-22 40-4 64-15 42 13 65 0 42-16 62-29 34-8 48-21v133H4Z"
              />
              <path
                className="fill-none stroke-[url(#dp-stroke)] stroke-[2.5] [stroke-dasharray:620] [stroke-dashoffset:0]"
                d="M4 115C29 108 39 104 67 106S102 91 129 96s40-28 68-22 40-4 64-15 42 13 65 0 42-16 62-29 34-8 48-21"
              />
              <circle className="fill-white stroke-indigo-600 stroke-[3]" cx="388" cy="30" r="5" />
            </svg>
            <div className="absolute bottom-0 left-8 right-0 flex justify-between text-[9px] text-slate-500">
              {months.map((month) => <span key={month}>{month}</span>)}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500">
          <span className="flex items-center gap-2">
            <i className="size-1.5 animate-pulse rounded-full bg-[#10B981]" /> Sample data
          </span>
          <span>Updated just now</span>
        </div>
      </div>

      <div className="absolute -bottom-1 right-0 z-20 flex items-center gap-3 rounded-[26px] border border-white/90 bg-white/80 p-3 shadow-[0_8px_24px_rgba(15,23,42,0.09)] backdrop-blur-2xl transition hover:scale-[1.03] sm:-right-6">
        <span className="grid size-9 place-items-center rounded-xl bg-[#4F46E5]/10 text-[#4F46E5]">
          <PikaIcon aria-hidden="true" icon={SparkleAi01Icon} size={19} />
        </span>
        <span className="grid gap-0.5">
          <b className="text-xs text-[#0F172A]">Worth a look</b>
          <small className="text-[11px] text-slate-500">Sales are up 18% this month</small>
        </span>
      </div>
    </div>
  );
}

export default DashboardPreview;
