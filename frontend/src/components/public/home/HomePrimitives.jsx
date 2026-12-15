import { ArrowRightIcon, GraphTrendLineUpwardIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";

export function Arrow() {
  return (
    <PikaIcon
      aria-hidden="true"
      className="size-4"
      icon={ArrowRightIcon}
      size={16}
    />
  );
}

export function Brand({ url = "#top", logoClassName = "" }) {
  return (
    <a
      href={url}
      className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-[#0F172A] sm:gap-2.5 sm:text-xl"
      aria-label="DataPilot BI home"
    >
      <span
        className={`grid size-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white shadow-[0_6px_16px_rgba(79,70,229,0.22)] transition hover:-translate-y-0.5 hover:rotate-[-6deg] hover:shadow-[0_10px_24px_rgba(79,70,229,0.32)] sm:size-9 ${logoClassName}`}
      >
        <PikaIcon
          aria-hidden="true"
          icon={GraphTrendLineUpwardIcon}
          size={22}
        />
      </span>
      DataPilot <span className="text-[#4F46E5]">BI</span>
    </a>
  );
}
