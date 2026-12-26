import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/instrument-sans/wght.css";
import {
  GraphTrendLineUpwardIcon,
  ShieldCheckIcon,
  SparkleAi01Icon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { SignIn, SignUp, useAuth } from "@clerk/react";
import { useLayoutEffect } from "react";
import DataPilotLoader from "../../components/common/DataPilotLoader.jsx";
import Header from "../../components/user/header/Header.jsx";

const appearance = {
  variables: {
    colorPrimary: "#4f46e5",
    colorBackground: "#ffffff",
    colorForeground: "#0f172a",
    colorNeutral: "#475569",
    borderRadius: "12px",
    fontFamily: '"Instrument Sans Variable", "Instrument Sans", sans-serif',
  },
  elements: {
    card: "w-full !max-w-none !rounded-[24px] !border !border-white/80 !bg-white/90 !p-4 !shadow-[0_18px_50px_rgba(15,23,42,0.08)] !backdrop-blur-md sm:!p-7",
    header: "hidden",
    headerTitle: "hidden",
    headerSubtitle: "hidden",
    socialButtonsBlockButton:
      "min-h-11 !rounded-xl !border !border-solid !border-slate-300 !bg-white !text-slate-800 !text-[13px] !font-semibold !shadow-sm !opacity-100 transition hover:!border-indigo-300 hover:!bg-indigo-50/50",
    socialButtonsBlockButtonText: "!font-semibold !text-slate-800 !opacity-100",
    formFieldInput:
      "min-h-11 !rounded-[10px] !border-slate-200 focus:!border-indigo-400 focus:!ring-4 focus:!ring-indigo-100",
    formButtonPrimary:
      "!min-h-11 !rounded-xl !bg-gradient-to-r !from-indigo-500 !to-indigo-600 !text-[13px] !font-semibold !shadow-md !shadow-indigo-500/20 transition hover:!from-indigo-600 hover:!to-indigo-700",
    footer: "!text-xs !text-slate-500",
    footerActionLink: "!font-semibold !text-indigo-600",
  },
};

export default function AuthPage({ mode }) {
  const { isLoaded } = useAuth();
  const isRegister = mode === "register";

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [mode]);

  if (!isLoaded) {
    return (
      <DataPilotLoader
        message={
          isRegister ? "Preparing account creation" : "Preparing secure sign-in"
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-indigo-50 via-slate-50 to-teal-50 text-slate-700 font-body">
        <div className="relative z-[1] mx-auto grid w-[calc(100%-clamp(2rem,8vw,5rem))] max-w-[1120px] items-center justify-center gap-10 py-10 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[1.05fr_.95fr] lg:py-6">
          <aside className="hidden lg:block">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-600/15 bg-white/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-indigo-600">
              <span className="size-[7px] rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]" />
              DataPilot BI
            </p>
            <h2 className="max-w-[12ch] font-display text-[clamp(2.4rem,4vw,3.4rem)] font-bold leading-[.98] tracking-[-.04em] text-slate-900">
              A clearer view of{" "}
              <span className="text-indigo-600">what to do next.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-500">
              Sign in to the same workspace your team uses to turn scattered
              numbers into decisions you can stand behind.
            </p>
            <ul className="mt-6 grid gap-3 p-0">
              <li className="grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-white/90 bg-white/60 p-4 shadow-sm">
                <span className="grid size-8 place-items-center rounded-[10px] bg-indigo-50 text-indigo-600">
                  <PikaIcon
                    aria-hidden="true"
                    icon={GraphTrendLineUpwardIcon}
                    size={16}
                  />
                </span>
                <span className="text-sm text-slate-500">
                  <strong className="block text-slate-900">
                    Live business pulse
                  </strong>
                  <span className="mt-1 block text-xs leading-5">
                    Revenue, customers, and movement in one place.
                  </span>
                </span>
              </li>
              <li className="grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-white/90 bg-white/60 p-4 shadow-sm">
                <span className="grid size-8 place-items-center rounded-[10px] bg-indigo-50 text-indigo-600">
                  <PikaIcon
                    aria-hidden="true"
                    icon={SparkleAi01Icon}
                    size={16}
                  />
                </span>
                <span className="text-sm text-slate-500">
                  <strong className="block text-slate-900">
                    Answers in plain language
                  </strong>
                  <span className="mt-1 block text-xs leading-5">
                    Ask what changed, then see the next step.
                  </span>
                </span>
              </li>
            </ul>
          </aside>

          <section className="flex flex-col items-center justify-center w-full max-w-[440px] lg:ml-auto">
            <div className="mb-5 text-center">
              <p className="mb-1 text-[11px] font-bold uppercase tracking-[.14em] text-indigo-600">
                {isRegister ? "Start with a clearer view" : "Welcome back"}
              </p>
              <h1 className="font-display text-[clamp(1.8rem,3vw,2.15rem)] font-semibold tracking-[-.03em] text-slate-900">
                {isRegister ? "Create your account" : "Sign in to DataPilot"}
              </h1>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                {isRegister
                  ? "Set up your workspace and turn business data into confident decisions."
                  : "Access your workspace and pick up where you left off."}
              </p>
            </div>

            <div>
              {isRegister ? (
                <SignUp
                  path="/register"
                  signInUrl="/login"
                  appearance={appearance}
                />
              ) : (
                <SignIn
                  path="/login"
                  signUpUrl="/register"
                  appearance={appearance}
                />
              )}
            </div>

            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <PikaIcon
                aria-hidden="true"
                className="text-emerald-600"
                icon={ShieldCheckIcon}
                size={16}
              />
              Your account and data are protected
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
