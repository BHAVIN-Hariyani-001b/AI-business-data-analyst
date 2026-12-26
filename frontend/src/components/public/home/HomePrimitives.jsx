import { ArrowRightIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import logo from "../../../assets/image/logo.png";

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

export function Brand({ url = "#top" }) {
  return (
    <a
      href={url}
      className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-[#0F172A] sm:gap-2.5 sm:text-xl"
      aria-label="DataPilot BI home"
    >
      <img
        alt=""
        aria-hidden="true"
        className="size-8 shrink-0 object-contain transition hover:-translate-y-0.5 sm:size-9"
        src={logo}
      />
      DataPilot <span className="text-[#4F46E5]">BI</span>
    </a>
  );
}
