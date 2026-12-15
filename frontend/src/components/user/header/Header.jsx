import { Link, useLocation } from "react-router-dom";
import { Brand } from "../../public/home/HomePrimitives";
import { Show, UserButton } from "@clerk/react";

function Header() {
  const { pathname } = useLocation();
  const isRegister = pathname.startsWith("/register");

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-slate-50/90 backdrop-blur-[16px] backdrop-saturate-[140%]">
      <div className="mx-auto flex min-h-[72px] w-[calc(100%-2rem)] max-w-[1120px] items-center justify-between gap-4 sm:w-[calc(100%-clamp(2rem,8vw,5rem))]">
        <Brand
          url="/"
          logoClassName="bg-[linear-gradient(135deg,#4f46e5,#6366f1)] text-white shadow-[0_6px_16px_rgba(79,70,229,0.22)]"
        />

        <Show when="signed-in">
          <UserButton />
        </Show>
        <Show when="signed-out">
          <nav
            className="flex shrink-0 items-center gap-1.5"
            aria-label="Account"
          >
            <Link
              className="hidden min-h-[38px] items-center justify-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-semibold text-slate-700 transition-colors duration-200 hover:bg-indigo-500/10 hover:text-indigo-600 focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-indigo-500/35 min-[521px]:inline-flex"
              to="/"
            >
              Back home
            </Link>
            {isRegister ? (
              <Link
                className="inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#655beb] to-indigo-600 px-3.5 text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(79,70,229,0.28)] transition duration-200 hover:-translate-y-px hover:shadow-[0_12px_24px_rgba(79,70,229,0.36)] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-indigo-500/35"
                to="/login"
              >
                Sign in
              </Link>
            ) : (
              <Link
                className="inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-[#655beb] to-indigo-600 px-3.5 text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(79,70,229,0.28)] transition duration-200 hover:-translate-y-px hover:shadow-[0_12px_24px_rgba(79,70,229,0.36)] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-indigo-500/35"
                to="/register"
              >
                Create account
              </Link>
            )}
          </nav>
        </Show>
      </div>
    </header>
  );
}

export default Header;
