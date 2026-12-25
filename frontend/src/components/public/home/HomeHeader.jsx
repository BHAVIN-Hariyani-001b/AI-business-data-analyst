import { UserCircleIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { Show, useAuth, UserButton } from "@clerk/react";
import { FaAngleRight } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";
import { Brand } from "./HomePrimitives.jsx";

function HomeHeader() {
  const links = [
    ["Process", "#platform"],
    ["Tools", "#features"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];
  const { isLoaded, isSignedIn } = useAuth();

  return (
    <div className="sticky top-0 z-30 px-0 py-2.5">
      <div className="mx-auto flex min-h-[68px] w-[calc(100%-2rem)] max-w-7xl items-center justify-between rounded-[22px] border border-white/90 bg-white/75 px-4 shadow-[0_12px_36px_rgba(15,23,42,0.075)] backdrop-blur-[22px] sm:px-8">
        <Brand />
        <nav className="hidden items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50/70 p-1 md:flex" aria-label="Main navigation">
          {links.map(([label, target]) => (
            <a
              key={label}
              href={target}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:-translate-y-px hover:bg-indigo-500/10 hover:text-indigo-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-500/35"
            >
              {label}
            </a>
          ))}
        </nav>

        {!isLoaded && !isSignedIn ? (
          <div className="size-8 animate-pulse rounded-full bg-slate-200" />
        ) : (
          <Show when="signed-in" className="">
            <div className="flex items-center gap-3">
              <UserButton />
              <NavLink
                to="/admin"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                Open workspace
                <FaAngleRight className="transition-transform duration-150 group-hover:translate-x-1" />
              </NavLink>
            </div>
          </Show>
        )}

        <Show when="signed-out">
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              to="/login"
              aria-label="Log in"
              className="inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-full px-2 text-xs font-medium text-slate-700 transition hover:-translate-y-px hover:bg-indigo-500/10 sm:px-4 sm:text-sm"
            >
              <PikaIcon aria-hidden="true" className="md:hidden" icon={UserCircleIcon} size={20} />
              <span className="hidden md:inline">Log in</span>
            </Link>
            <Link
              to="/register"
              className="group inline-flex min-h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#655beb] to-indigo-600 px-2.5 py-2 text-[11px] font-semibold text-white shadow-[0_10px_30px_rgba(79,70,229,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(79,70,229,0.42)] sm:px-4 sm:text-[13px]"
            >
              Get started
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Show>
      </div>
    </div>
  );
}

export default HomeHeader;
